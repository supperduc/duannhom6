<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class VerifyEmail extends Mailable
{
    use Queueable, SerializesModels;

    public $verificationUrl;
    public $resend;

    /**
     * Create a new message instance.
     */
    public function __construct($verificationUrl, $resend = false)
    {
        $this->verificationUrl = $verificationUrl;
        $this->resend = $resend;
    }

    public function build()
    {
        return $this
            ->subject('Xác thực email của bạn')
            ->with([
                'url' => $this->verificationUrl,
            ]);
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Verify Email',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        $viewName = $this->resend ? 'emails.reset-verify-email' : 'emails.verify-email';
        return new Content(
            view: $viewName
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
