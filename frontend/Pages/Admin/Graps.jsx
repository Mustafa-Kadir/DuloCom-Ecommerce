import styles from './admin.module.css'

export default function Graphs(){
    return (
        <div className={styles.graphContaner}>

<div className={styles.tableContainer}>

<table style={{border:"1px"}}>
<tr>
    <th>Id</th>
    <th>Product</th>
    <th>price</th>
    <th>Date</th>
</tr>
<tr>
    <td>1</td>
    <td>Jucket</td>
    <td>$40</td>
</tr>

</table>
</div>

<div className={styles.chart}>


</div>

        </div>
    )
}