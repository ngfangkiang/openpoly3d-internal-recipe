// Asset: urban_sidewalk_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m top-center locked modular urban sidewalk tile with granite curbs, utility cover, drain grate, tactile strips & optional bollard.
export const meta = {
    id: 'urban_sidewalk_tile',
    name: 'Urban Sidewalk Tile',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_tile', 'curb_edge', 'night_guide_light'],
    sceneTags: ['sidewalk', 'pavement', 'curb', 'urban', 'modular', 'floor', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_concrete', options: ['civic_concrete', 'terracotta_plaza', 'granite_metro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.28, step: 0.04 },
        hasDrainGrate: { type: 'boolean', group: 'structure', default: true },
        hasTactileStrip: { type: 'boolean', group: 'structure', default: true },
        hasCurbBollard: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Civic Curb Tile', values: { colorway: 'civic_concrete', accentColor: '', slabThickness: 0.18, hasDrainGrate: true, hasTactileStrip: true, hasCurbBollard: false, nightMode: false } },
        compact_min: { label: 'Slim Plain Paver', values: { colorway: 'civic_concrete', accentColor: '', slabThickness: 0.12, hasDrainGrate: false, hasTactileStrip: false, hasCurbBollard: false, nightMode: false } },
        grand_max: { label: 'Deep Plaza Bollard', values: { colorway: 'granite_metro', accentColor: '', slabThickness: 0.28, hasDrainGrate: true, hasTactileStrip: true, hasCurbBollard: true, nightMode: false } },
        night_or_state: { label: 'Lit Night Curb', values: { colorway: 'granite_metro', accentColor: '#00E5FF', slabThickness: 0.20, hasDrainGrate: true, hasTactileStrip: false, hasCurbBollard: true, nightMode: true } },
        alt_silhouette: { label: 'Terracotta Promenade', values: { colorway: 'terracotta_plaza', accentColor: '#FF9E2C', slabThickness: 0.24, hasDrainGrate: false, hasTactileStrip: true, hasCurbBollard: true, nightMode: false } }
    },
    relatedAssets: ['urban_crosswalk_corner', 'cast_iron_street_lamp', 'modular_bus_stop_shelter', 'park_planter_curb_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_concrete', 'terracotta_plaza', 'granite_metro'], 'civic_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.12, 0.28, 0.18);
    const hasDrainGrate = options.hasDrainGrate !== undefined ? Boolean(options.hasDrainGrate) : true;
    const hasTactileStrip = options.hasTactileStrip !== undefined ? Boolean(options.hasTactileStrip) : true;
    const hasCurbBollard = options.hasCurbBollard !== undefined ? Boolean(options.hasCurbBollard) : false;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, hasDrainGrate, hasTactileStrip, hasCurbBollard, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_concrete: { paver: '#9AA3AE', paverAlt: '#8C96A2', curb: '#6E7784', mortar: '#4A515C', tactile: '#E3B336', iron: '#353C46', brass: '#D4A24C', glow: '#FF9E2C' },
        terracotta_plaza: { paver: '#B98268', paverAlt: '#A8725A', curb: '#7D6E65', mortar: '#524944', tactile: '#D9A63B', iron: '#3A3A40', brass: '#D8A852', glow: '#FF9E2C' },
        granite_metro: { paver: '#7A838F', paverAlt: '#6D7682', curb: '#525A66', mortar: '#383E47', tactile: '#E5BE42', iron: '#2E343E', brass: '#C8A252', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabThickness,
        subbaseTopY: -0.024,
        paverThick: 0.036,
        curbH: 0.048,
        curbTopY: 0.012,
        curbZStart: 0.64,
        curbZEnd: 0.996,
        copingZStart: -0.996,
        copingZEnd: -0.86,
        paverZStart: -0.84,
        paverZEnd: 0.62,
        rValve: 0.125,
        rBollard: 0.072,
        bollardH: 0.78,
        rBolt: 0.012,
        smoothness: roleProfile.smoothness || 2.4
    });

    const aoRange = [-L.slabThickness, 0.02];
    const matPaver = makeMat('mat_tile_concrete', 'stone_mineral', { color: pal.paver, roughness: 0.88, metalness: 0.02, aoYRange: aoRange });
    const matPaverAlt = makeMat('mat_tile_concrete_alt', 'stone_mineral', { color: pal.paverAlt, roughness: 0.86, metalness: 0.02, aoYRange: aoRange });
    const matCurb = makeMat('mat_tile_curb', 'stone_mineral', { color: pal.curb, roughness: 0.84, metalness: 0.03, aoYRange: aoRange });
    const matMortar = makeMat('mat_tile_mortar', 'stone_mineral', { color: pal.mortar, roughness: 0.92, metalness: 0.0, aoYRange: aoRange });
    const matTactile = makeMat('mat_tile_tactile', 'secondary_trim', { color: pal.tactile, roughness: 0.52, metalness: 0.06, microKind: 'rubber' });
    const matIron = makeMat('mat_tile_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_tile_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matValveDecal = makeCanvasDecal('mat_utility_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#38404A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.28, cy + Math.sin(ang) * w * 0.28);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.41, cy + Math.sin(ang) * w * 0.41);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#D4DCE6';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MUNICIPAL', cx, cy - 16, w * 0.50);
        ctx2d.fillText('UTILITY', cx, cy + 18, w * 0.46);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_concrete) matByName.mat_tile_concrete.color.set(p.paver);
        if (matByName.mat_tile_concrete_alt) matByName.mat_tile_concrete_alt.color.set(p.paverAlt);
        if (matByName.mat_tile_curb) matByName.mat_tile_curb.color.set(p.curb);
        if (matByName.mat_tile_mortar) matByName.mat_tile_mortar.color.set(p.mortar);
        if (matByName.mat_tile_tactile) matByName.mat_tile_tactile.color.set(p.tactile);
        if (matByName.mat_tile_iron) matByName.mat_tile_iron.color.set(p.iron);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_emissive) {
            matByName.mat_tile_emissive.color.set(g);
            setDayEmissive(matByName.mat_tile_emissive, g, 0.20);
            setNightEmissive(matByName.mat_tile_emissive, g, 1.6);
        }
    });

    const subbaseH = L.slabThickness - Math.abs(L.subbaseTopY);
    const subbaseGeo = makeRoundedBox(L.tileW, subbaseH, L.tileD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const subbaseMesh = markNamedPart(makeMesh('sidewalk_subbase_slab', subbaseGeo, matMortar));
    subbaseMesh.position.set(0, L.subbaseTopY - subbaseH * 0.5, 0);
    animGroup.add(subbaseMesh);
    subbaseGeo.dispose();

    const cols = 4;
    const rows = 3;
    const gap = 0.016;
    const usableW = 1.992;
    const usableD = L.paverZEnd - L.paverZStart;
    const cellW = (usableW - gap * (cols - 1)) / cols;
    const cellD = (usableD - gap * (rows - 1)) / rows;
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(cellW, L.paverThick, cellD, 0.008, { segments: 2, smoothness: L.smoothness }));

    let pIdx = 1;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const px = -usableW * 0.5 + cellW * 0.5 + c * (cellW + gap);
            const pz = L.paverZStart + cellD * 0.5 + r * (cellD + gap);
            const microY = (rand() - 0.5) * 0.0024;
            const matChoice = (r + c) % 2 === 0 ? matPaver : matPaverAlt;
            const paver = markNamedPart(makeMesh(`paver_tile_${pIdx}`, paverGeo, matChoice));
            paver.position.set(px, -L.paverThick * 0.5 + microY, pz);
            animGroup.add(paver);
            pIdx++;
        }
    }
    paverGeo.dispose();

    const copingD = L.copingZEnd - L.copingZStart;
    const copingW = 0.986;
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingW, L.paverThick + 0.006, copingD, 0.008, { segments: 2, smoothness: L.smoothness }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const coping = markNamedPart(makeMesh(`back_edge_coping_${tag}`, copingGeo, matCurb));
        coping.position.set(sgn * (copingW * 0.5 + 0.008), 0.006 - (L.paverThick + 0.006) * 0.5, (L.copingZStart + L.copingZEnd) * 0.5);
        animGroup.add(coping);
    }
    copingGeo.dispose();

    const jointXGeo = makeRoundedBox(1.984, 0.012, 0.012, 0.003, 1, 2.4);
    const jointX = makeMesh('expansion_joint_strip_x', jointXGeo, matMortar);
    jointX.position.set(0, -0.012, L.paverZStart + cellD + gap * 0.5);
    animGroup.add(jointX);
    jointXGeo.dispose();

    const jointZGeo = makeRoundedBox(0.012, 0.012, usableD - 0.02, 0.003, 1, 2.4);
    const jointZ = makeMesh('expansion_joint_strip_z', jointZGeo, matMortar);
    jointZ.position.set(0, -0.018, (L.paverZStart + L.paverZEnd) * 0.5);
    animGroup.add(jointZ);
    jointZGeo.dispose();

    const curbD = L.curbZEnd - L.curbZStart;
    const curbCenterZ = (L.curbZStart + L.curbZEnd) * 0.5;
    if (hasDrainGrate) {
        const sideCurbW = 0.69;
        const sideCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideCurbW, L.curbH, curbD, 0.014, { segments: 2, smoothness: L.smoothness }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const curbBlock = markNamedPart(makeMesh(`curb_stone_${tag}`, sideCurbGeo, matCurb));
            curbBlock.position.set(sgn * (0.304 + sideCurbW * 0.5), L.curbTopY - L.curbH * 0.5, curbCenterZ);
            animGroup.add(curbBlock);
        }
        sideCurbGeo.dispose();

        const basinW = 0.56;
        const basinD = curbD - 0.02;
        const basinGeo = makeRecessedPanel(basinW, 0.044, basinD, 0.036, 0.032, 0.006, { upAxis: '+y' });
        const basin = markNamedPart(makeMesh('drain_basin_frame', basinGeo, matIron));
        basin.position.set(0, L.curbTopY - 0.024, curbCenterZ);
        animGroup.add(basin);
        basinGeo.dispose();

        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(basinW - 0.076, 0.016, 0.026, 0.004, 1, 2.5));
        for (let s = 0; s < 5; s++) {
            const sz = curbCenterZ - 0.096 + s * 0.048;
            const slat = makeMesh(`drain_slat_${s + 1}`, slatGeo, matIron);
            slat.position.set(0, L.curbTopY - 0.012, sz);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.010, 6);
        let bIdx = 1;
        for (const bx of [-basinW * 0.5 + 0.022, basinW * 0.5 - 0.022]) {
            for (const bz of [curbCenterZ - basinD * 0.5 + 0.022, curbCenterZ + basinD * 0.5 - 0.022]) {
                const bolt = makeMesh(`drain_bolt_${bIdx}`, boltGeo, matBrass);
                bolt.position.set(bx, L.curbTopY - 0.001, bz);
                animGroup.add(bolt);
                bIdx++;
            }
        }
        boltGeo.dispose();
    } else {
        const curbCount = 4;
        const curbGap = 0.014;
        const curbW = (1.992 - curbGap * (curbCount - 1)) / curbCount;
        const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbW, L.curbH, curbD, 0.014, { segments: 2, smoothness: L.smoothness }));
        for (let i = 0; i < curbCount; i++) {
            const cx = -0.996 + curbW * 0.5 + i * (curbW + curbGap);
            const curbBlock = markNamedPart(makeMesh(`curb_stone_${i + 1}`, curbGeo, matCurb));
            curbBlock.position.set(cx, L.curbTopY - L.curbH * 0.5, curbCenterZ);
            animGroup.add(curbBlock);
        }
        curbGeo.dispose();
    }

    const valveX = -0.50;
    const valveZ = -0.52;
    const valveRingGeo = new THREE.TorusGeometry(L.rValve + 0.014, 0.014, 8, 20);
    valveRingGeo.rotateX(Math.PI * 0.5);
    const valveRing = markNamedPart(makeMesh('utility_valve_ring', valveRingGeo, matIron));
    valveRing.position.set(valveX, 0.004, valveZ);
    animGroup.add(valveRing);
    valveRingGeo.dispose();

    const valvePlateGeo = makeLatheProfile([[0, -0.008], [L.rValve, -0.008], [L.rValve, 0.006], [L.rValve - 0.006, 0.010], [0, 0.010]], 20);
    const valvePlate = markNamedPart(makeMesh('utility_valve_plate', valvePlateGeo, matIron));
    valvePlate.position.set(valveX, 0.0, valveZ);
    animGroup.add(valvePlate);
    valvePlateGeo.dispose();

    mountSurfaceDecal('utility_valve_decal', valvePlate, matValveDecal, [L.rValve * 1.72, L.rValve * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.052, 0.006, 1, 2.6));
    const ledLensGeo = makeRoundedBox(0.082, 0.010, 0.024, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * 0.42;
        const housing = markNamedPart(makeMesh(`curb_led_housing_${tag}`, ledHousingGeo, matIron));
        housing.position.set(hx, L.curbTopY + 0.003, curbCenterZ);
        const lens = markNamedPart(makeMesh(`curb_led_lens_${tag}`, ledLensGeo, matGlow, false));
        lens.position.set(hx, L.curbTopY + 0.012, curbCenterZ);
        animGroup.add(housing, lens);
    }
    ledHousingGeo.dispose();
    ledLensGeo.dispose();

    if (hasTactileStrip) {
        const padW = 0.88;
        const padD = 0.26;
        const padZ = 0.44;
        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, 0.016, padD, 0.005, 1, 2.5));
        const ribGeo = makeRoundedBox(padW - 0.08, 0.008, 0.022, 0.004, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.48;
            const pad = markNamedPart(makeMesh(`tactile_pad_${tag}`, padGeo, matTactile));
            pad.position.set(px, 0.002, padZ);
            animGroup.add(pad);
            for (let ri = 0; ri < 4; ri++) {
                const rz = padZ - 0.075 + ri * 0.050;
                const rib = makeMesh(`tactile_rib_${tag}_${ri + 1}`, ribGeo, matTactile);
                rib.position.set(px, 0.010, rz);
                animGroup.add(rib);
            }
        }
        padGeo.dispose();
        ribGeo.dispose();
    }

    if (hasCurbBollard) {
        const bx = 0.68;
        const bz = curbCenterZ;
        const rFlange = 0.125;
        const flangeGeo = makeLatheProfile([
            [0, 0.0], [rFlange, 0.0], [rFlange, 0.018], [rFlange - 0.012, 0.024], [0, 0.024]
        ], 18);
        const flange = markNamedPart(makeMesh('bollard_flange_plate', flangeGeo, matIron));
        flange.position.set(bx, L.curbTopY - 0.006, bz);
        animGroup.add(flange);
        flangeGeo.dispose();

        const rB = L.rBollard;
        const shaftGeo = makeLatheProfile([
            [0, 0.0], [rB * 1.12, 0.0], [rB * 1.06, 0.08], [rB, 0.14],
            [rB * 0.96, L.bollardH - 0.14], [rB * 1.04, L.bollardH - 0.11],
            [rB * 0.94, L.bollardH - 0.06], [rB * 0.62, L.bollardH - 0.015], [0, L.bollardH]
        ], 20);
        const shaft = markNamedPart(makeMesh('bollard_shaft', shaftGeo, matIron));
        shaft.position.set(bx, L.curbTopY + 0.010, bz);
        animGroup.add(shaft);
        shaftGeo.dispose();

        const collarGeo = new THREE.TorusGeometry(rB * 1.02, 0.013, 8, 20);
        collarGeo.rotateX(Math.PI * 0.5);
        const collar = markNamedPart(makeMesh('bollard_collar_brass', collarGeo, matBrass));
        collar.position.set(bx, L.curbTopY + L.bollardH - 0.12, bz);
        animGroup.add(collar);
        collarGeo.dispose();

        const glowBandGeo = new THREE.TorusGeometry(rB * 1.00, 0.009, 8, 20);
        glowBandGeo.rotateX(Math.PI * 0.5);
        const glowBand = markNamedPart(makeMesh('bollard_glow_ring', glowBandGeo, matGlow, false));
        glowBand.position.set(bx, L.curbTopY + L.bollardH - 0.18, bz);
        animGroup.add(glowBand);
        glowBandGeo.dispose();

        const bBoltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014, 6);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const bBolt = makeMesh(`bollard_bolt_${k + 1}`, bBoltGeo, matBrass);
            bBolt.position.set(bx + Math.cos(ang) * (rFlange - 0.026), L.curbTopY + 0.018, bz + Math.sin(ang) * (rFlange - 0.026));
            animGroup.add(bBolt);
        }
        bBoltGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(subbaseMesh, { name: 'col_sidewalk_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}