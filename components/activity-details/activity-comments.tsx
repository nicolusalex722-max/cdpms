// components/activity-details/activity-comments.tsx
"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { initials } from "@/lib/cdpms/user";
import type { ActivityComment } from "./types";

interface ActivityCommentsProps {
  comments: ActivityComment[];
  onPost: (text: string) => void;
}

export function ActivityComments({ comments, onPost }: ActivityCommentsProps) {
  const [text, setText] = useState("");

  function submit() {
    const trimmed = text.trim();
    if (!trimmed) return;
    onPost(trimmed);
    setText("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Comments ({comments.length})</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {comments.length === 0 ? (
          <p className="text-sm text-muted-foreground">No comments yet.</p>
        ) : (
          <ul className="space-y-4">
            {comments.map((c) => (
              <li key={c.id} className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                    {initials(c.author)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium">{c.author}</span>
                    <span className="ml-2 text-xs text-muted-foreground">{c.date}</span>
                  </p>
                  <p className="mt-0.5 whitespace-pre-line text-sm text-muted-foreground">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-2 border-t pt-5 print:hidden">
          <Label htmlFor="new-comment">Add a comment</Label>
          <Textarea id="new-comment" placeholder="Write a comment..." value={text} onChange={(e) => setText(e.target.value)} />
          <Button size="sm" disabled={!text.trim()} onClick={submit}>Post Comment</Button>
        </div>
      </CardContent>
    </Card>
  );
}
