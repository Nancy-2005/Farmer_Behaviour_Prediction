from sklearn.tree import DecisionTreeClassifier
import numpy as np

class RecommendationEngine:
    def __init__(self):
        # Technology Details Database
        self.tech_details = {
             'Agricultural Drone': {
                'name_ta': 'விவசாய ட்ரோன்',
                'description': 'For efficient pesticide spraying and monitoring.',
                'cost': '₹5 Lakhs - ₹10 Lakhs',
                'subsidy': '40-50% Subsidy available'
            },
            'IoT Soil Sensors': {
                'name_ta': 'IoT மண் சென்சார்கள்',
                'description': 'Real-time soil moisture and nutrient monitoring.',
                'cost': '₹15,000 - ₹50,000',
                'subsidy': 'Part of Smart Farming schemes'
            },
            'Precision Agriculture Tools': {
                'name_ta': 'துல்லியமான வேளாண்மை கருவிகள்',
                'description': 'GPS guided optimization of field variability.',
                'cost': 'Varies',
                'subsidy': 'Project based'
            },
            'Smart Greenhouse System': {
                'name_ta': 'ஸ்ார்ட் பசுமை இல்லம்',
                'description': 'Automated climate control for high-value crops.',
                'cost': '₹1000/sq.m onwards',
                'subsidy': '50% under NHM'
            },
            'Auto Irrigation Controller': {
                'name_ta': 'தானியங்கி நீர்ப்பாசன கட்டுப்பாட்டாளர்',
                'description': 'Schedule watering automatically via mobile.',
                'cost': '₹5,000 - ₹20,000',
                'subsidy': 'Included in Micro Irrigation'
            },
            'Hydroponics System': {
                'name_ta': 'ஹைட்ரோபோனிக்ஸ் அமைப்பு',
                'description': 'Soil-less farming for high yield.',
                'cost': '₹5 Lakhs onwards',
                'subsidy': 'Back-ended subsidy available'
            },
            'Drip Irrigation': {
                'name_ta': 'சொட்டு நீர் பாசனம்',
                'description': 'Saves 40-60% water, increases yield.',
                'cost': '₹45,000/acre',
                'subsidy': '100% for Small/Marginal, 75% for others'
            },
            'Sprinkler Irrigation': {
                'name_ta': 'தெளிப்பு நீர் பாசனம்',
                'description': 'Suitable for close growing crops like pulses.',
                'cost': '₹20,000/acre',
                'subsidy': '75% Subsidy'
            },
            'Soil Testing Kit': {
                'name_ta': 'மண் பரிசோதனை கருவி',
                'description': 'Check soil NPK and pH levels instantly.',
                'cost': '₹2,000 - ₹5,000',
                'subsidy': 'Available at KVKs'
            },
            'Power Tiller': {
                'name_ta': 'விசை உழுவை',
                'description': 'For ploughing and weeding in small farms.',
                'cost': '₹1.5 Lakhs - ₹2 Lakhs',
                'subsidy': '40-50% Subsidy'
            },
            'Solar Water Pump': {
                'name_ta': 'சூரிய சக்தி நீர் பம்பி',
                'description': 'Eco-friendly irrigation without electricity bills.',
                'cost': '₹2 Lakhs - ₹5 Lakhs',
                'subsidy': 'up to 60% under PM-KUSUM'
            },
             'Mini Tractor': {
                'name_ta': 'சிறிய டிராக்டர்',
                'description': 'Ideal for orchards and inter-culture operations.',
                'cost': '₹3 Lakhs - ₹5 Lakhs',
                'subsidy': 'Subject to availability'
            },
            'Seed Drill': {
                'name_ta': ' விதைக்கும் கருவி',
                'description': 'For proper line sowing and seed saving.',
                'cost': '₹15,000 - ₹40,000',
                'subsidy': '40% Subsidy'
            },
            'Basic Drip Kit': {
                'name_ta': 'எளிய சொட்டு நீர் கருவி',
                'description': 'Low cost drip for small vegetable gardens.',
                'cost': '₹2,000 - ₹5,000',
                'subsidy': 'None'
            },
            'Manual Sprayer': {
                'name_ta': 'கையால் இயக்கும் தெளிப்பான்',
                'description': 'Essential for plant protection.',
                'cost': '₹2,000',
                'subsidy': '50% Subsidy'
            },
            'Vermicompost Unit': {
                'name_ta': 'மண்புழு உர அலகு',
                'description': 'Turn farm waste into rich fertilizer.',
                'cost': '₹10,000 (Construction)',
                'subsidy': 'Support under NHM'
            },
            'Improved Seeds': {
                'name_ta': 'மேம்படுத்தப்பட்ட விதைகள்',
                'description': 'High yielding and disease resistant varieties.',
                'cost': 'Subsidized rates',
                'subsidy': 'Available at Agr. Depots'
            },
            'Tarpaulin Sheets': {
                'name_ta': 'தார்பாய் விரிப்புகள்',
                'description': 'For drying crops and protection from rain.',
                'cost': '₹1,500 - ₹3,000',
                'subsidy': '50% Subsidy'
            }
        }

        # 1. Technology Hierarchies STRICTLY by adoption category
        self.technology_recommendations = {
            'High': [
                'Agricultural Drone', 'IoT Soil Sensors', 'Precision Agriculture Tools', 
                'Smart Greenhouse System', 'Auto Irrigation Controller', 'Hydroponics System'
            ],
            'Moderate': [
                'Drip Irrigation', 'Sprinkler Irrigation', 'Soil Testing Kit', 
                'Power Tiller', 'Solar Water Pump', 'Mini Tractor', 'Seed Drill'
            ],
            'Low': [
                'Basic Drip Kit', 'Manual Sprayer', 'Vermicompost Unit', 
                'Improved Seeds', 'Tarpaulin Sheets'
            ]
        }
        
        # 2. Crop Database: STRICTLY mapped to Soil and Water
        self.crop_database = {
            'Rice': {
                'water_need': 'High',
                'suitable_soil': ['Clay', 'Loamy', 'Black Soil', 'Alluvial Soil'],
                'technologies': ['Transplanter', 'Combine Harvester']
            },
            'Sugarcane': {
                'water_need': 'High',
                'suitable_soil': ['Loamy', 'Clay', 'Alluvial Soil', 'Black Soil'],
                'technologies': ['Drip', 'Power Weeder']
            },
            'Banana': {
                'water_need': 'High',
                'suitable_soil': ['Alluvial Soil', 'Clay', 'Loamy', 'Red Soil'],
                'technologies': ['Propping', 'Drip']
            },
            'Cotton': {
                'water_need': 'Moderate',
                'suitable_soil': ['Black Soil', 'Loamy', 'Clay', 'Red Soil'],
                'technologies': ['Picker', 'Sprayer']
            },
            'Turmeric': {
                'water_need': 'Moderate',
                'suitable_soil': ['Red Soil', 'Loamy', 'Alluvial Soil', 'Clay', 'Black Soil'],
                'technologies': ['Boiler', 'Polishing Machine']
            },
            'Maize': {
                'water_need': 'Moderate',
                'suitable_soil': ['Red Soil', 'Loamy', 'Black Soil', 'Sandy Loam'],
                'technologies': ['Sheller', 'Harvester']
            },
            'Chillies': {
                'water_need': 'Moderate',
                'suitable_soil': ['Black Soil', 'Red Soil', 'Loamy', 'Sandy Loam'],
                'technologies': ['Solar Dryer', 'Drip']
            },
            'Coconut': {
                'water_need': 'Moderate',
                'suitable_soil': ['Sandy Soil', 'Alluvial Soil', 'Red Soil', 'Loamy'],
                'technologies': ['Tree Climber', 'Drip']
            },
            'Groundnut': {
                'water_need': 'Low',
                'suitable_soil': ['Sandy Soil', 'Red Soil', 'Sandy Loam', 'Loamy'],
                'technologies': ['Decorticator', 'Digger']
            },
            'Pulses': {
                'water_need': 'Low',
                'suitable_soil': ['Loamy', 'Red Soil', 'Black Soil', 'Clay', 'Sandy Loam'],
                'technologies': ['Sprinkler', 'Seed Drill']
            },
            'Millets': {
                'water_need': 'Low',
                'suitable_soil': ['Red Soil', 'Sandy Soil', 'Late-rite Soil', 'Loamy', 'Sandy Loam'],
                'technologies': ['Destoner', 'Dehuller']
            },
            'Oilseeds': {
                'water_need': 'Low',
                'suitable_soil': ['Red Soil', 'Sandy Loam', 'Loamy'],
                'technologies': ['Oil Expeller', 'Rotavator']
            }
        }
    
    def get_technology_recommendations(self, farmer_data):
        """Get personalized technology recommendations based on Adoption Category"""
        
        adoption_category = farmer_data.get('adoption_category')
        
        # Fallback
        if not adoption_category: adoption_category = 'Moderate' 

        # Normalize category string
        if 'High' in adoption_category: target_cat = 'High'
        elif 'Moderate' in adoption_category: target_cat = 'Moderate'
        else: target_cat = 'Low'
             
        current_tech = farmer_data.get('technologies_used', [])
        
        # Base recommendations strictly from the category list
        base_tech_names = self.technology_recommendations.get(target_cat, [])
        
        # Filter and Objectify
        recommendations = []
        for tech_name in base_tech_names:
            if tech_name in current_tech: continue
            
            details = self.tech_details.get(tech_name, {})
            recommendations.append({
                'name': tech_name,
                'name_ta': details.get('name_ta', tech_name),
                'description': details.get('description', ''),
                'cost': details.get('cost', ''),
                'subsidy': details.get('subsidy', '')
            })
        
        # --- Context-Aware Additions ---
        land_area = float(farmer_data.get('land_area') or 0)
        water_avail = farmer_data.get('water_availability')
        
        # Example Addition: Basic Drip for Water Scarcity
        if water_avail == 'Scarce' and 'Drip Irrigation' not in current_tech and 'Basic Drip Kit' not in current_tech:
            tech_sugg = 'Basic Drip Kit' if target_cat == 'Low' else 'Drip Irrigation'
            if not any(r['name'] == tech_sugg for r in recommendations):
                details = self.tech_details.get(tech_sugg, {})
                recommendations.insert(0, {
                    'name': tech_sugg,
                    'name_ta': details.get('name_ta', tech_sugg),
                    'description': details.get('description', ''),
                    'cost': details.get('cost', ''),
                    'subsidy': details.get('subsidy', '')
                })
            
        return recommendations[:6]
    
    def get_crop_recommendations(self, farmer_data):
        """Get crop recommendations strictly based on Soil and Water"""
        
        soil_type = farmer_data.get('soil_type')
        water_availability = farmer_data.get('water_availability')
        
        if not soil_type: return []
        
        water_level = 'Moderate'
        if water_availability in ['Abundant', 'High']: water_level = 'High'
        elif water_availability in ['Scarce', 'Low']: water_level = 'Low'
        
        recommended_crops = []
        
        for crop, details in self.crop_database.items():
            if soil_type not in details['suitable_soil']: continue
                
            crop_water = details['water_need']
            
            is_water_suitable = False
            if crop_water == 'High':
                if water_level == 'High': is_water_suitable = True
            elif crop_water == 'Moderate':
                if water_level in ['High', 'Moderate']: is_water_suitable = True
            else: 
                is_water_suitable = True
                
            if is_water_suitable:
                # Format for frontend
                recommended_crops.append({
                    'crop': crop,
                    'reason': f"Suitable for {soil_type} and {water_availability} water.",
                    'technologies': details.get('technologies', [])
                })
                
        return recommended_crops

    def get_all_recommendations(self, farmer_data):
        return {
            'technologies': self.get_technology_recommendations(farmer_data),
            'crops': self.get_crop_recommendations(farmer_data)
        }

recommendation_engine = RecommendationEngine()
