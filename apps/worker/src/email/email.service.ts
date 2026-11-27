import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import process from 'process';

@Injectable()
export class EmailService implements OnModuleInit {

    private readonly logger = new Logger(EmailService.name);
    private transporter:nodemailer.Transporter;

    async onModuleInit() {
        this.transporter = nodemailer.createTransport({
            service:'gmail',
            auth:{
                user:process.env.SMTP_USER,
                pass:process.env.SMTP_PASS
            }
        })

        await this.transporter.verify();

        this.logger.log('Email transporter connected successfully');
    }

    async sendMail(data:{to:string,subject:string,body:string}){

        return await this.transporter.sendMail({
            from:process.env.SMTP_USER,
            to:data.to,
            subject:data.subject,
            text:data.body
        });

    }

}
