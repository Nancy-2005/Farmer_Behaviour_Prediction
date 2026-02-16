from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.pdfgen import canvas
from datetime import datetime
import os

class PDFReportGenerator:
    def __init__(self):
        self.styles = getSampleStyleSheet()
        self._create_custom_styles()
    
    def _create_custom_styles(self):
        """Create custom paragraph styles"""
        self.styles.add(ParagraphStyle(
            name='CustomTitle',
            parent=self.styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor('#2d5016'),
            spaceAfter=30,
            alignment=TA_CENTER
        ))
        
        self.styles.add(ParagraphStyle(
            name='SectionHeader',
            parent=self.styles['Heading2'],
            fontSize=16,
            textColor=colors.HexColor('#4a7c2c'),
            spaceAfter=12,
            spaceBefore=12
        ))

    
    def generate_report(self, farmer_data, user_data, adoption_result, recommendations, schemes, language='en'):
        """Generate comprehensive farmer report"""
        filename = f"farmer_report_{user_data['id']}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        filepath = os.path.join('reports', filename)
        
        # Create reports directory if not exists
        if not os.path.exists('reports'):
            os.makedirs('reports')
        
        # Create PDF document
        doc = SimpleDocTemplate(filepath, pagesize=A4)
        story = []
        
        # Title
        if language == 'ta':
            title = Paragraph("விவசாயி தொழில்நுட்ப ஏற்பு அறிக்கை", self.styles['CustomTitle'])
        else:
            title = Paragraph("Farmer Technology Adoption Report", self.styles['CustomTitle'])
        story.append(title)
        story.append(Spacer(1, 0.3*inch))
        
        # Farmer Details Section
        story.append(Paragraph("Farmer Details / விவசாயி விவரங்கள்", self.styles['SectionHeader']))
        
        farmer_details = [
            ['Name / பெயர்:', user_data.get('name', 'N/A')],
            ['District / மாவட்டம்:', user_data.get('district', 'N/A')],
            ['Age / வயது:', str(farmer_data.get('age', 'N/A'))],
            ['Education / கல்வி:', farmer_data.get('education', 'N/A')],
            ['Experience / அனுபவம்:', f"{farmer_data.get('experience', 'N/A')} years"],
            ['Land Area / நில பரப்பு:', f"{farmer_data.get('land_area', 'N/A')} acres"],
            ['Current Crop / தற்போதைய பயிர்:', farmer_data.get('crops', 'N/A')],
        ]
        
        details_table = Table(farmer_details, colWidths=[3*inch, 3*inch])
        details_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#e8f5e9')),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
            ('GRID', (0, 0), (-1, -1), 1, colors.grey)
        ]))
        story.append(details_table)
        story.append(Spacer(1, 0.3*inch))
        
        # Adoption Score Section
        story.append(Paragraph("Technology Adoption Score / தொழில்நுட்ப ஏற்பு மதிப்பெண்", self.styles['SectionHeader']))
        
        adoption_score = adoption_result.get('adoption_score', 0)
        adoption_category = adoption_result.get('adoption_category', 'N/A')
        
        score_data = [
            ['Adoption Score / ஏற்பு மதிப்பெண்:', f"{adoption_score}%"],
            ['Category / வகை:', adoption_category],
            ['Segment / பிரிவு:', farmer_data.get('segmentation_cluster', 'N/A')]
        ]
        
        score_table = Table(score_data, colWidths=[3*inch, 3*inch])
        score_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#fff3e0')),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 11),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
            ('GRID', (0, 0), (-1, -1), 1, colors.grey)
        ]))
        story.append(score_table)
        story.append(Spacer(1, 0.3*inch))
        
        # Strengths and Weaknesses
        story.append(Paragraph("Analysis / பகுப்பாய்வு", self.styles['SectionHeader']))
        
        strengths = self._analyze_strengths(farmer_data)
        weaknesses = self._analyze_weaknesses(farmer_data)
        
        story.append(Paragraph("<b>Strengths / பலம்:</b>", self.styles['BodyText']))
        for strength in strengths:
            story.append(Paragraph(f"• {strength}", self.styles['BodyText']))
        
        story.append(Spacer(1, 0.2*inch))
        story.append(Paragraph("<b>Areas for Improvement / மேம்படுத்த வேண்டிய பகுதிகள்:</b>", self.styles['BodyText']))
        for weakness in weaknesses:
            story.append(Paragraph(f"• {weakness}", self.styles['BodyText']))
        
        story.append(Spacer(1, 0.3*inch))
        
        # Technology Recommendations
        story.append(Paragraph("Recommended Technologies / பரிந்துரைக்கப்பட்ட தொழில்நுட்பங்கள்", self.styles['SectionHeader']))
        
        tech_recommendations = recommendations.get('technologies', [])
        if tech_recommendations:
            tech_data = [['Technology / தொழில்நுட்பம்', 'Benefits / நன்மைகள்', 'Cost / செலவு']]
            for tech in tech_recommendations[:5]:
                tech_data.append([
                    f"{tech['name']}\n{tech['name_ta']}",
                    tech['description'],
                    tech['cost']
                ])
            
            tech_table = Table(tech_data, colWidths=[2*inch, 2.5*inch, 1.5*inch])
            tech_table.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#4a7c2c')),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                ('FONTSIZE', (0, 0), (-1, 0), 11),
                ('FONTSIZE', (0, 1), (-1, -1), 9),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
                ('GRID', (0, 0), (-1, -1), 1, colors.grey),
                ('VALIGN', (0, 0), (-1, -1), 'TOP')
            ]))
            story.append(tech_table)
        
        story.append(Spacer(1, 0.3*inch))
        
        # Government Schemes
        story.append(Paragraph("Eligible Government Schemes / தகுதியான அரசு திட்டங்கள்", self.styles['SectionHeader']))
        
        if schemes:
            scheme_data = [['Scheme / திட்டம்', 'Benefits / நன்மைகள்']]
            for scheme in schemes[:8]:
                scheme_data.append([
                    f"{scheme['name']}\n{scheme['name_ta']}",
                    scheme['benefits']
                ])
            
            scheme_table = Table(scheme_data, colWidths=[3*inch, 3*inch])
            scheme_table.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1565c0')),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                ('FONTSIZE', (0, 0), (-1, 0), 11),
                ('FONTSIZE', (0, 1), (-1, -1), 9),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
                ('GRID', (0, 0), (-1, -1), 1, colors.grey),
                ('VALIGN', (0, 0), (-1, -1), 'TOP')
            ]))
            story.append(scheme_table)
        
        story.append(Spacer(1, 0.3*inch))
        
        # Footer
        footer_text = f"Report generated on {datetime.now().strftime('%d-%m-%Y %H:%M')}"
        story.append(Paragraph(footer_text, self.styles['BodyText']))
        
        # Build PDF
        doc.build(story)
        
        return filepath
    
    def _analyze_strengths(self, farmer_data):
        """Analyze farmer strengths"""
        strengths = []
        
        if farmer_data.get('land_ownership') == 'Owned':
            strengths.append("Land ownership provides stability")
        
        tech_count = len(farmer_data.get('technologies_used', []))
        if tech_count >= 3:
            strengths.append(f"Already using {tech_count} technologies - good adoption mindset")
        
        if farmer_data.get('has_insurance'):
            strengths.append("Has crop insurance - risk management awareness")
        
        if farmer_data.get('openness', 0) >= 4:
            strengths.append("High openness to new technologies")
        
        if farmer_data.get('education') in ['Higher Secondary', 'Graduate']:
            strengths.append("Good educational background")
        
        scheme_count = len(farmer_data.get('schemes_aware', []))
        if scheme_count >= 4:
            strengths.append(f"Aware of {scheme_count} government schemes")
        
        if not strengths:
            strengths.append("Willing to learn and improve")
        
        return strengths
    
    def _analyze_weaknesses(self, farmer_data):
        """Analyze areas for improvement"""
        weaknesses = []
        
        tech_count = len(farmer_data.get('technologies_used', []))
        if tech_count < 2:
            weaknesses.append("Limited technology adoption - explore modern farming tools")
        
        if not farmer_data.get('has_insurance'):
            weaknesses.append("No crop insurance - consider PMFBY for risk protection")
        
        if farmer_data.get('water_availability') == 'Scarce':
            weaknesses.append("Water scarcity - drip irrigation highly recommended")
        
        if farmer_data.get('market_linkage') == 'No':
            weaknesses.append("No market linkage - explore eNAM and Uzhavar Sandhai")
        
        scheme_count = len(farmer_data.get('schemes_aware', []))
        if scheme_count < 3:
            weaknesses.append("Limited scheme awareness - learn about available government support")
        
        if farmer_data.get('savings_habit') in ['Never', 'Rarely']:
            weaknesses.append("Improve savings habit for financial stability")
        
        if not weaknesses:
            weaknesses.append("Continue current good practices")
        
        return weaknesses

# Global PDF generator instance
pdf_generator = PDFReportGenerator()
