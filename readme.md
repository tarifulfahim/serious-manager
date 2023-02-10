
# Serious Manager

A Fantasy Premier League assistant, built for busy people.

This tool will help managers who want to get highest point in FPL, by suggesting:-
- Optimal Transfer Choice
- Predicting Highest Scoring Team
- Best Captain Option

## Tech Stack

**Client:** NextJs, MantineUI, TailwindCSS  
**Server:** Node, Express  
**Model:** Python, Pandas, scikit-learn, Matplotlib

## Installation Manual
**Client-side web application**

*Prerequisites*
- [NodeJS](https://nodejs.org/en/download/)  
- [Yarn](https://classic.yarnpkg.com/lang/en/docs/install)

*Run These Commands*

```
> cd ./web-application # moving from root to application folder
> yarn install  # It will install all the dependencies
> yarn run dev # It will run the project in localhost:3000
```
**Running the model**  

*Prerequisites*
- [python3](https://www.python.org/downloads/release/python-380/)  (3.8.x)  
- [jupyter-notebook](https://jupyter.org/install#jupyter-notebook) or  [Google Colab](https://colab.research.google.com/) to run the model.

```
> cp ./data/complete_timeseries.csv ./model 
> cp ./data/test/players_raw.csv ./model 
> cp ./data/test/complete_timeseries_dataset.csv ./model 
# these commands will copy necessary data to required path
```
```
> cd ./model # moving from root to model folder
```
```
./gameweek_prediction.ipynb
# run this file for getting gameweek prediction
```
```
./neural-network-model.ipynb
# run this file for executing neural network model
```
## Team  
**Team Name:** Besi Serious  
**Project Number:** 21  
**Project Title:** Serious Manager
## Members


|   SL | Name                   | Registration | Contribution       | GitHub Username                                                                                  |
| ---: | ----------------------------- | -------- | :--------------------: | ------------------------------------------------------------------------------------------------- |
|   01 | Md. Mehedi Hasan Jibon     | 2018331002   | ![ ](https://img.shields.io/badge/Decision%20Tree,Random%20Forest-Model-%2346B2E0)  ![ ](https://img.shields.io/badge/Neural%20Network-Model-%2346B2E0) ![ ](https://img.shields.io/badge/Map%20Data%20Points%20With%20Understat-Dataset-%238D3DAF)  ![ ](https://img.shields.io/badge/Performance%20Analysis-Tesing-%23CAD5E2)  | [@thisisjibon](https://www.github.com/thisisjibon) |
|   02 | Asif Ahmed      | 2018331006   | ![ ](https://img.shields.io/badge/Contributed%20To%20The%20Frontend-Frontend-%231FAA59)  ![ ](https://img.shields.io/badge/Players%20Raw%20Data%20Collection-Dataset-%238D3DAF)  | [@kowshiq006](https://www.github.com/kowshiq006)  |
|   03 | Tufail Ahmed     | 2018331010   |  ![ ](https://img.shields.io/badge/Contributed%20To%20The%20Slide-Presentation-%23E5D68A)  ![ ](https://img.shields.io/badge/Gameweek%20Data%20Collection-Dataset-%238D3DAF)    | [@Tufail-Ahmed-10](https://www.github.com/2018331010) |
|   04 | Md. Tariful Islam     | 2018331042   | ![ ](https://img.shields.io/badge/Contributed%20To%20The%20Frontend-Frontend-%231FAA59)  ![ ](https://img.shields.io/badge/Timeseries%20Random%20Forest-Model-%2346B2E0)   ![ ](https://img.shields.io/badge/Timeseries%20Data%20Organization-Dataset-%238D3DAF) | [@2018331042](https://www.github.com/2018331042) |
|   05 | Moksedur Rahman Sohan     | 2018331068   |  ![ ](https://img.shields.io/badge/Cleaned%20The%20Data-Dataset-%238D3DAF) ![ ](https://img.shields.io/badge/Built%20Server-Backend-%23E03B8B) ![ ](https://img.shields.io/badge/Contributed%20to%20and%20Integrate%20the%20Backend-Frontend-%231FAA59)  | [@shikarisohan](https://www.github.com/shikarisohan) |

## Acknowledgement
We would like to express our sincerest gratitude to our project supervisor **Enamul Hassan** sir, for providing valuable feedback, support and expertise which helped us navigate to the new challanges.
- **Enamul Hassan**

  - **Assistant Professor**, Dept. of CSE, SUST

    :arrow_forward:  **Contact:**

    **Office Address:** Room no: 119, Department of Computer Science and Engineering, Dr. M. A. Wazed Miah IICT Building, Shahjalal University of Science and Technology,          Sylhet-3114  
    **Phone:** +8801914061632  
    **Email:** enam-cse@sust.edu  

    :arrow_forward:   **Faculty Web Page:**

    [https://www.sust.edu/d/cse/faculty-profile-detail/590/4](https://www.sust.edu/d/cse/faculty-profile-detail/590/4)

We would also like to acknowledge a datasource named **Understat**, which helped us to collect crucial datapoints which eventually helped us build the huge dataset of players.
- **Understat** 
  - a website which provided us different api endpoints to settled up our serious manager with player data    
  
    :arrow_forward:  **Premier League Data:**
    
    [https://understat.com/league/EPL](https://understat.com/league/EPL)
