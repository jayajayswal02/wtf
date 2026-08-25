'use client';

import { useState } from 'react';
import styles from './ContactUs.module.css';

export default function ContactUs() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    role: 'student',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormState({
        name: '',
        email: '',
        role: 'student',
        message: ''
      });
      // Clear success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className={`${styles.contactSection} section-padding`}>
      <div className={`${styles.contactContainer} container`}>
        <div className={styles.grid}>
          {/* Contact Details */}
          <div className={styles.infoCol}>
            <span className={styles.subtitle}>Get in Touch</span>
            <h2 className={styles.title}>
              Let's Build <span className="text-gradient">Resilience</span> Together
            </h2>
            <p className={styles.desc}>
              Are you an institution looking to support your students? Or a licensed therapist interested in joining our verified network? Reach out today, and our wellness coordination team will guide you through onboarding.
            </p>

            <div className={styles.detailsList}>
              <div className={styles.detailItem}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className={styles.detailText}>
                  <h4>Email Us</h4>
                  <a href="mailto:support@wtf-platform.com">support@wtf-platform.com</a>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className={styles.detailText}>
                  <h4>Call Us</h4>
                  <a href="tel:+18009839355">+1 (800) WTF-WELL</a>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className={styles.detailText}>
                  <h4>Headquarters</h4>
                  <p>100 Mindfulness Way, Suite 400<br />Boston, MA 02110</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className={styles.formCol}>
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Send an Inquiry</h3>
              
              {submitSuccess ? (
                <div className={styles.successMessage}>
                  <svg className={styles.successIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h4>Inquiry Sent Successfully!</h4>
                  <p>Thank you for reaching out. A WTF support representative will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="name" className={styles.label}>Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="email" className={styles.label}>Work Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="jane@institution.edu"
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="role" className={styles.label}>I am a...</label>
                    <select
                      id="role"
                      name="role"
                      value={formState.role}
                      onChange={handleChange}
                      className={styles.select}
                    >
                      <option value="student">Student looking for Support</option>
                      <option value="institution">Educational Institution Administrator</option>
                      <option value="therapist">Licensed Therapist</option>
                      <option value="other">General Inquirer</option>
                    </select>
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="message" className={styles.label}>How can we help you?</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Describe your student wellness goals or practice requests..."
                      required
                      rows={5}
                      className={styles.textarea}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={styles.submitBtn}
                  >
                    {isSubmitting ? (
                      <span className={styles.spinner}></span>
                    ) : 'Submit Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
