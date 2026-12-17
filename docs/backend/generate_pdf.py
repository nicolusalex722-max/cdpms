
#!/usr/bin/env python3
"""Generate CDPMS Backend Blueprint PDF from Markdown using fpdf2."""

import os
import re
from fpdf import FPDF
from fpdf.enums import XPos, YPos, MethodReturnValue


# ---------------------------------------------------------
# FILE PATHS
# ---------------------------------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MD_PATH = os.path.join(BASE_DIR, "CDPMS_Backend_Blueprint.md")
PDF_PATH = os.path.join(BASE_DIR, "CDPMS_Backend_Blueprint.pdf")


if not os.path.exists(MD_PATH):
    raise FileNotFoundError(f"Markdown source not found: {MD_PATH}")

with open(MD_PATH, "r", encoding="utf-8") as file:
    MD_CONTENT = file.read()


# ---------------------------------------------------------
# CONFIGURATION
# ---------------------------------------------------------

PRIMARY_COLOR = (26, 35, 126)
SECONDARY_COLOR = (48, 63, 159)
TEXT_COLOR = (50, 50, 50)
MUTED_COLOR = (120, 120, 120)

TABLE_HEADER_COLOR = (63, 81, 181)
TABLE_ALT_COLOR = (245, 245, 245)
TABLE_BORDER_COLOR = (205, 205, 205)

CONTENT_WIDTH = 174


# ---------------------------------------------------------
# TEXT UTILITIES
# ---------------------------------------------------------

def clean_text(text):
    """Convert common Unicode characters to PDF-safe equivalents."""

    replacements = {
        "\u2014": "-",
        "\u2013": "-",
        "\u2019": "'",
        "\u2018": "'",
        "\u201c": '"',
        "\u201d": '"',
        "\u2022": "*",
        "\u2192": "->",
        "\u2193": "v",
        "\u2190": "<-",
        "\u2502": "|",
        "\u2500": "-",
        "\u2248": "~",
        "\u2265": ">=",
        "\u2264": "<=",
        "\u00d7": "x",
        "\u00f7": "/",
        "\u00b1": "+/-",
        "\u00a9": "(c)",
        "\u00ae": "(r)",
        "\u2122": "(tm)",
        "\u20ac": "EUR",
        "\u00a3": "GBP",
        "\u00a5": "JPY",
        "\u00b0": "deg",
        "\u00a0": " ",
    }

    for old, new in replacements.items():
        text = text.replace(old, new)

    return text.encode("ascii", errors="replace").decode("ascii")


def strip_markdown(text):
    """Remove Markdown formatting for plain-text contexts such as tables."""

    text = re.sub(r"!\[([^\]]*)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"(\*\*|__)(.*?)\1", r"\2", text)
    text = re.sub(r"(\*|_)(.*?)\1", r"\2", text)
    text = re.sub(r"`([^`]+)`", r"\1", text)
    text = re.sub(r"~~(.*?)~~", r"\1", text)

    return clean_text(text.strip())


def parse_inline(pdf, text, font_size=9.5, color=TEXT_COLOR):
    """Render inline Markdown formatting using FPDF write()."""

    pattern = re.compile(
        r"(\*\*.*?\*\*|__.*?__|`.*?`|\*.*?\*|_.*?_|~~.*?~~)"
    )

    pdf.set_font("Helvetica", "", font_size)
    pdf.set_text_color(*color)

    position = 0

    for match in pattern.finditer(text):

        # Normal text before formatting
        normal = text[position:match.start()]

        if normal:
            pdf.write(5, clean_text(normal))

        token = match.group(0)

        if token.startswith(("**", "__")):
            value = token[2:-2]
            pdf.set_font("Helvetica", "B", font_size)
            pdf.write(5, clean_text(value))

        elif token.startswith("`"):
            value = token[1:-1]
            pdf.set_font("Courier", "", font_size - 0.5)
            pdf.set_text_color(90, 50, 130)
            pdf.write(5, clean_text(value))

        elif token.startswith("~~"):
            value = token[2:-2]
            pdf.set_font("Helvetica", "I", font_size)
            pdf.write(5, clean_text(value))

        elif token.startswith("*") or token.startswith("_"):
            value = token[1:-1]
            pdf.set_font("Helvetica", "I", font_size)
            pdf.write(5, clean_text(value))

        position = match.end()

        pdf.set_font("Helvetica", "", font_size)
        pdf.set_text_color(*color)

    # Remaining normal text
    remaining = text[position:]

    if remaining:
        pdf.write(5, clean_text(remaining))


# ---------------------------------------------------------
# PDF CLASS
# ---------------------------------------------------------

class CDPMSPDF(FPDF):

    def header(self):

        if self.page_no() > 1:

            self.set_font("Helvetica", "B", 8)
            self.set_text_color(100, 100, 100)

            self.cell(
                0,
                6,
                "CDPMS Backend Architecture Blueprint v1.0",
                new_x=XPos.LMARGIN,
                new_y=YPos.NEXT,
            )

            self.set_y(18)

            self.set_draw_color(220, 220, 220)
            self.set_line_width(0.2)

            self.line(
                self.l_margin,
                self.get_y(),
                self.w - self.r_margin,
                self.get_y(),
            )

            self.ln(5)

    def footer(self):

        if self.page_no() > 1:

            self.set_y(-12)
            self.set_font("Helvetica", "I", 7)
            self.set_text_color(150, 150, 150)

            self.cell(
                0,
                6,
                "CDPMS Backend Blueprint - Design Phase",
                align="C",
            )


# ---------------------------------------------------------
# HEADING RENDERER
# ---------------------------------------------------------

def render_heading(pdf, level, text):

    text = strip_markdown(text)

    if level == 1:

        pdf.add_page()

        pdf.set_font("Helvetica", "B", 17)
        pdf.set_text_color(*PRIMARY_COLOR)

        pdf.multi_cell(
            0,
            10,
            text,
            new_x=XPos.LMARGIN,
            new_y=YPos.NEXT,
        )

        pdf.ln(2)

        pdf.set_draw_color(*PRIMARY_COLOR)
        pdf.set_line_width(0.7)

        pdf.line(
            pdf.l_margin,
            pdf.get_y(),
            pdf.l_margin + 45,
            pdf.get_y(),
        )

        pdf.ln(7)

    elif level == 2:

        pdf.ln(3)
        pdf.set_font("Helvetica", "B", 13)
        pdf.set_text_color(*SECONDARY_COLOR)

        pdf.multi_cell(
            0,
            7,
            text,
            new_x=XPos.LMARGIN,
            new_y=YPos.NEXT,
        )

        pdf.ln(2)

    elif level == 3:

        pdf.ln(2)
        pdf.set_font("Helvetica", "B", 11)
        pdf.set_text_color(63, 81, 181)

        pdf.multi_cell(
            0,
            6,
            text,
            new_x=XPos.LMARGIN,
            new_y=YPos.NEXT,
        )

        pdf.ln(1)

    elif level == 4:

        pdf.ln(2)
        pdf.set_font("Helvetica", "B", 10)
        pdf.set_text_color(92, 107, 192)

        pdf.multi_cell(
            0,
            6,
            text,
            new_x=XPos.LMARGIN,
            new_y=YPos.NEXT,
        )

    else:

        pdf.ln(1)
        pdf.set_font("Helvetica", "B", 9.5)
        pdf.set_text_color(*TEXT_COLOR)

        pdf.multi_cell(
            0,
            5,
            text,
            new_x=XPos.LMARGIN,
            new_y=YPos.NEXT,
        )

    pdf.set_text_color(*TEXT_COLOR)


# ---------------------------------------------------------
# TITLE PAGE
# ---------------------------------------------------------

def render_title_page(pdf, title):

    pdf.set_y(65)

    pdf.set_font("Helvetica", "B", 24)
    pdf.set_text_color(*PRIMARY_COLOR)

    pdf.multi_cell(
        0,
        13,
        strip_markdown(title),
        align="C",
        new_x=XPos.LMARGIN,
        new_y=YPos.NEXT,
    )

    pdf.ln(12)

    pdf.set_font("Helvetica", "", 14)
    pdf.set_text_color(100, 100, 100)

    pdf.multi_cell(
        0,
        8,
        "Career Development and Performance Management System",
        align="C",
        new_x=XPos.LMARGIN,
        new_y=YPos.NEXT,
    )

    pdf.ln(18)

    pdf.set_font("Helvetica", "", 10)
    pdf.set_text_color(*MUTED_COLOR)

    details = [
        "Version: 1.0",
        "Status: Design Phase - Pre-Implementation",
        "Date: December 2026",
        "Technology Stack: Next.js, PostgreSQL, Drizzle ORM, Supabase, TypeScript",
    ]

    for detail in details:

        pdf.cell(
            0,
            7,
            clean_text(detail),
            align="C",
            new_x=XPos.LMARGIN,
            new_y=YPos.NEXT,
        )

    pdf.add_page()


# ---------------------------------------------------------
# TABLE UTILITIES
# ---------------------------------------------------------

def is_separator_row(row):

    if not row:
        return False

    return all(
        re.fullmatch(r":?-{3,}:?", cell.strip()) is not None
        for cell in row
    )


def parse_table_row(line):

    return [
        cell.strip()
        for cell in line.strip().strip("|").split("|")
    ]


def calculate_table_widths(pdf, header, rows):

    num_cols = len(header)
    available_width = pdf.epw

    if num_cols == 0:
        return []

    pdf.set_font("Helvetica", "", 7.5)

    minimum = available_width * 0.10
    maximum = available_width * 0.40

    desired = []

    for index in range(num_cols):

        values = [header[index]]

        for row in rows:
            if index < len(row):
                values.append(row[index])

        longest = max(
            (pdf.get_string_width(strip_markdown(v)) for v in values),
            default=minimum,
        )

        desired.append(
            max(minimum, min(longest + 7, maximum))
        )

    total = sum(desired)

    return [
        width * available_width / total
        for width in desired
    ]


def get_cell_height(pdf, text, width, line_height=4.2, padding=1.5):

    text = strip_markdown(text)

    pdf.set_font("Helvetica", "", 7.5)

    measured = pdf.multi_cell(
        width - padding * 2,
        line_height,
        text,
        dry_run=True,
        output=MethodReturnValue.HEIGHT,
    )

    return max(line_height + padding * 2, measured + padding * 2)


def draw_table_header(pdf, header, widths):

    pdf.set_font("Helvetica", "B", 8)
    pdf.set_text_color(255, 255, 255)
    pdf.set_fill_color(*TABLE_HEADER_COLOR)

    start_x = pdf.l_margin
    start_y = pdf.get_y()

    line_height = 4.5
    padding = 1.5

    heights = [
        get_cell_height(pdf, text, widths[i], line_height, padding)
        for i, text in enumerate(header)
    ]

    row_height = max(heights)

    for index, text in enumerate(header):

        x = start_x + sum(widths[:index])

        pdf.set_fill_color(*TABLE_HEADER_COLOR)
        pdf.rect(x, start_y, widths[index], row_height, style="DF")

        pdf.set_xy(x + padding, start_y + padding)

        pdf.set_font("Helvetica", "B", 8)
        pdf.set_text_color(255, 255, 255)

        pdf.multi_cell(
            widths[index] - padding * 2,
            line_height,
            strip_markdown(text),
            align="C",
            new_x=XPos.RIGHT,
            new_y=YPos.TOP,
        )

    pdf.set_xy(start_x, start_y + row_height)

    return row_height


def draw_table_row(pdf, row, widths, row_index):

    start_x = pdf.l_margin
    start_y = pdf.get_y()

    line_height = 4.2
    padding = 1.5

    normalized_row = [
        row[i] if i < len(row) else ""
        for i in range(len(widths))
    ]

    heights = [
        get_cell_height(pdf, text, widths[i], line_height, padding)
        for i, text in enumerate(normalized_row)
    ]

    row_height = max(heights)

    if start_y + row_height > pdf.page_break_trigger:

        pdf.add_page()
        return False

    for index, text in enumerate(normalized_row):

        x = start_x + sum(widths[:index])

        if row_index % 2 == 1:
            pdf.set_fill_color(*TABLE_ALT_COLOR)
        else:
            pdf.set_fill_color(255, 255, 255)

        pdf.set_draw_color(*TABLE_BORDER_COLOR)

        pdf.rect(
            x,
            start_y,
            widths[index],
            row_height,
            style="DF",
        )

        pdf.set_xy(x + padding, start_y + padding)

        pdf.set_font("Helvetica", "", 7.5)
        pdf.set_text_color(*TEXT_COLOR)

        pdf.multi_cell(
            widths[index] - padding * 2,
            line_height,
            strip_markdown(text),
            new_x=XPos.RIGHT,
            new_y=YPos.TOP,
        )

    pdf.set_xy(start_x, start_y + row_height)

    return True


def render_table(pdf, rows):

    if not rows:
        return

    header = rows[0]

    data_rows = [
        row for row in rows[1:]
        if not is_separator_row(row)
    ]

    num_cols = len(header)

    if num_cols == 0:
        return

    # Normalize rows to the header column count
    data_rows = [
        (row + [""] * num_cols)[:num_cols]
        for row in data_rows
    ]

    widths = calculate_table_widths(pdf, header, data_rows)

    pdf.ln(2)

    draw_table_header(pdf, header, widths)

    for index, row in enumerate(data_rows):

        result = draw_table_row(pdf, row, widths, index)

        # Repeat header after a page break
        if result is False:

            draw_table_header(pdf, header, widths)

            draw_table_row(pdf, row, widths, index)

    pdf.ln(4)

    pdf.set_text_color(*TEXT_COLOR)


# ---------------------------------------------------------
# CODE BLOCK RENDERER
# ---------------------------------------------------------

def render_code_block(pdf, code_lines):

    pdf.ln(2)

    line_height = 4

    for line in code_lines:

        text = clean_text(line.rstrip())

        # Preserve empty code lines
        if not text:
            text = " "

        pdf.set_font("Courier", "", 7)
        pdf.set_text_color(60, 60, 60)
        pdf.set_fill_color(248, 248, 248)

        pdf.multi_cell(
            pdf.epw,
            line_height,
            text,
            border=0,
            fill=True,
            new_x=XPos.LMARGIN,
            new_y=YPos.NEXT,
        )

    pdf.ln(3)


# ---------------------------------------------------------
# LIST RENDERER
# ---------------------------------------------------------

def render_list_item(pdf, text, prefix="*"):

    pdf.set_font("Helvetica", "", 9.5)
    pdf.set_text_color(*TEXT_COLOR)

    pdf.set_x(pdf.l_margin + 5)

    pdf.cell(
        6,
        5,
        prefix,
        new_x=XPos.RIGHT,
        new_y=YPos.TOP,
    )

    parse_inline(pdf, text, font_size=9.5)

    pdf.ln(5)


# ---------------------------------------------------------
# TABLE OF CONTENTS
# ---------------------------------------------------------

def render_toc(pdf, lines, start_index):

    pdf.ln(5)

    pdf.set_font("Helvetica", "B", 16)
    pdf.set_text_color(*PRIMARY_COLOR)

    pdf.cell(
        0,
        10,
        "Table of Contents",
        new_x=XPos.LMARGIN,
        new_y=YPos.NEXT,
    )

    pdf.ln(4)

    index = start_index + 1

    while index < len(lines):

        current = lines[index].strip()

        if current.startswith("#"):
            break

        if current.startswith("- ["):

            match = re.match(
                r"- \[(.+?)\]\(#(.+?)\)",
                current,
            )

            if match:

                title = match.group(1)

                pdf.set_font("Helvetica", "", 9.5)
                pdf.set_text_color(*TEXT_COLOR)

                pdf.set_x(pdf.l_margin + 4)

                pdf.cell(
                    0,
                    6,
                    clean_text(title),
                    new_x=XPos.LMARGIN,
                    new_y=YPos.NEXT,
                )

        index += 1

    pdf.ln(8)

    return index


# ---------------------------------------------------------
# MAIN MARKDOWN PARSER
# ---------------------------------------------------------

def parse_markdown_to_pdf(pdf, md_text):

    lines = md_text.splitlines()

    index = 0
    first_h1_seen = False

    while index < len(lines):

        line = lines[index]
        stripped = line.strip()

        # Empty lines
        if not stripped:
            index += 1
            continue

        # Table of Contents
        if re.match(r"^#{1,6}\s+Table of Contents\s*$", stripped, re.I):

            index = render_toc(pdf, lines, index)
            continue

        # Headings: # through ######
        heading = re.match(r"^(#{1,6})\s+(.+?)\s*#*\s*$", stripped)

        if heading:

            level = len(heading.group(1))
            title = heading.group(2).strip()

            # First H1 becomes the cover title
            if level == 1 and not first_h1_seen:

                first_h1_seen = True
                render_title_page(pdf, title)

            else:

                render_heading(pdf, level, title)

            index += 1
            continue

        # Horizontal rule
        if re.fullmatch(r"[-*_]{3,}", stripped):

            pdf.ln(2)
            pdf.set_draw_color(200, 200, 200)
            pdf.set_line_width(0.3)

            pdf.line(
                pdf.l_margin,
                pdf.get_y(),
                pdf.w - pdf.r_margin,
                pdf.get_y(),
            )

            pdf.ln(5)

            index += 1
            continue

        # Fenced code block
        if stripped.startswith("```"):

            index += 1
            code_lines = []

            while index < len(lines):

                if lines[index].strip().startswith("```"):
                    break

                code_lines.append(lines[index])
                index += 1

            # Skip closing fence
            if index < len(lines):
                index += 1

            render_code_block(pdf, code_lines)
            continue

        # Markdown table
        if stripped.startswith("|"):

            table_rows = []

            while index < len(lines) and lines[index].strip().startswith("|"):

                table_rows.append(
                    parse_table_row(lines[index])
                )

                index += 1

            render_table(pdf, table_rows)
            continue

        # Bullet list
        bullet = re.match(r"^[-*+]\s+(.+)", stripped)

        if bullet:

            render_list_item(pdf, bullet.group(1), "*")
            index += 1
            continue

        # Numbered list
        numbered = re.match(r"^(\d+)\.\s+(.+)", stripped)

        if numbered:

            render_list_item(
                pdf,
                numbered.group(2),
                numbered.group(1) + ".",
            )

            index += 1
            continue

        # Blockquote
        if stripped.startswith(">"):

            quote = stripped.lstrip("> ").strip()

            pdf.set_x(pdf.l_margin + 5)
            pdf.set_font("Helvetica", "I", 9)
            pdf.set_text_color(100, 100, 100)

            pdf.multi_cell(
                pdf.epw - 5,
                5,
                strip_markdown(quote),
                new_x=XPos.LMARGIN,
                new_y=YPos.NEXT,
            )

            pdf.set_text_color(*TEXT_COLOR)
            pdf.ln(2)

            index += 1
            continue

        # Regular paragraph: collect wrapped Markdown lines
        paragraph_lines = [stripped]
        index += 1

        while index < len(lines):

            next_line = lines[index].strip()

            if not next_line:
                break

            if re.match(r"^#{1,6}\s+", next_line):
                break

            if next_line.startswith(("```", "|", ">", "- ", "* ", "+ ")):
                break

            if re.match(r"^\d+\.\s+", next_line):
                break

            if re.fullmatch(r"[-*_]{3,}", next_line):
                break

            paragraph_lines.append(next_line)
            index += 1

        paragraph = " ".join(paragraph_lines)

        pdf.set_x(pdf.l_margin)
        parse_inline(pdf, paragraph, font_size=9.5)
        pdf.ln(6)


# ---------------------------------------------------------
# GENERATE PDF
# ---------------------------------------------------------

def main():

    pdf = CDPMSPDF(
        orientation="P",
        unit="mm",
        format="A4",
    )

    pdf.set_margins(18, 18, 18)
    pdf.set_auto_page_break(auto=True, margin=18)

    pdf.add_page()

    parse_markdown_to_pdf(pdf, MD_CONTENT)

    pdf.output(PDF_PATH)

    print("\nPDF generated successfully!")
    print(f"Location: {PDF_PATH}")
    print(f"File size: {os.path.getsize(PDF_PATH):,} bytes")
    print(f"Total pages: {pdf.page_no()}")


if __name__ == "__main__":
    main()
