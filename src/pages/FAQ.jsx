import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const faqs = [
  {
    question: 'Is it easy to use?',
    answer:
      'Yes! Our system is designed for shop owners, not tech experts. You can start tracking sales in minutes without any training. We also provide free support via WhatsApp and email.',
  },
  {
    question: 'Does it work on mobile?',
    answer:
      'Absolutely. Simple Retail works perfectly on phones, tablets, and PCs. Your data syncs automatically across all devices, so you can manage your shop from anywhere.',
  },
  {
    question: 'How do I track credit customers?',
    answer:
      'Just add customers as you give them credit. The system automatically tracks who owes you money, how much, and when they last paid. You can send payment reminders with a single tap.',
  },
  {
    question: 'Can I see daily profit?',
    answer:
      'Yes! Every day, the system calculates your exact profit based on sales, costs, and expenses. No more guessing—just clear numbers you can trust.',
  },
  {
    question: 'Who is this for?',
    answer:
      'This is designed for small shop owners—groceries, clothing, stationery, electronics, or any retail business. If you have a shop and want to stop using notebooks, this is for you.',
  },
];

function FAQ() {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box sx={{ background: 'white', py: { xs: 6, md: 12 }, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: '768px', mx: 'auto' }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h2" sx={{ color: '#0b1c30' }}>
              Frequently Asked Questions
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {faqs.map((faq, idx) => (
              <Card
                key={idx}
                sx={{
                  border: '1px solid rgba(187, 202, 191, 0.1)',
                  boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
                }}
              >
                <Accordion
                  expanded={expanded === idx}
                  onChange={handleChange(idx)}
                  sx={{ boxShadow: 'none' }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: '24px',
                        color: '#0b1c30',
                      }}
                    >
                      {faq.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography
                      sx={{
                        color: '#3c4a42',
                        fontSize: '16px',
                        lineHeight: '24px',
                      }}
                    >
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Card>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default FAQ;
