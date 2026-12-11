// Asset: upper_wall_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic wall-mounted kitchen/interior upper cabinet with articulated shaker glass doors,
// recessed interior shelving & crockery, rear French cleat hardware, and optional under-cabinet brass rail.

export const meta = {
    id: 'upper_wall_cabinet',
    name: 'Upper Wall Cabinet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.58, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wall_storage', 'openable_cabinet_doors', 'under_cabinet_lighting'],
    sceneTags: ['cabinet', 'wall_cabinet', 'kitchen', 'furniture', 'interior', 'wood', 'glass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'sage_shaker', 'matte_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.16, step: 0.08 },
        hasUnderRail: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Shaker', values: { colorway: 'warm_oak', accentColor: '', widthSpan: 0.92, hasUnderRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Unit', values: { colorway: 'sage_shaker', accentColor: '', widthSpan: 0.72, hasUnderRail: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Slate', values: { colorway: 'matte_slate', accentColor: '', widthSpan: 1.16, hasUnderRail: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Under-Glow', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', widthSpan: 0.96, hasUnderRail: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Minimal Sage', values: { colorway: 'sage_shaker', accentColor: '#00E5FF', widthSpan: 1.04, hasUnderRail: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_base_cabinet', 'butcher_block_island', 'retro_ceramic_kettle', 'wall_spice_shelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'sage_shaker', 'matte_slate'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.72, 1.16, 0.92);
    const hasUnderRail = options.hasUnderRail !== undefined ? Boolean(options.hasUnderRail) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasUnderRail, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', trim: '#734B28', brass: '#D4A24C', steel: '#4B535E', ceramic: '#FFF6E5', dishAccent: '#3B8C5A', glow: '#FF9E2C' },
        sage_shaker: { wood: '#6A8372', trim: '#4F6557', brass: '#D8AB56', steel: '#464F59', ceramic: '#FAF4E8', dishAccent: '#C96F4B', glow: '#FFF0B8' },
        matte_slate: { wood: '#464E5B', trim: '#313742', brass: '#C4CED9', steel: '#2E343D', ceramic: '#EEF3F7', dishAccent: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabH = 0.78 * S;
    const cabD = 0.36 * S;
    const wallT = 0.030 * S;
    const backT = 0.024 * S;
    const baseY = hasUnderRail ? 0.145 * S : 0.0;
    const doorGap = 0.008 * S;
    const doorW = (cabW - wallT * 1.10 - doorGap) * 0.5;
    const doorH = cabH - 0.052 * S;
    const doorT = 0.024 * S;
    const maxOpenDeg = 105;

    const L = strictLayout({
        S, cabW, cabH, cabD, wallT, backT, baseY,
        carcassCenterY: baseY + cabH * 0.5,
        innerW: cabW - wallT * 2,
        innerH: cabH - wallT * 2,
        innerD: cabD - backT,
        innerBackZ: -cabD * 0.5 + backT,
        frontFaceZ: cabD * 0.5,
        backFaceZ: -cabD * 0.5,
        crownBaseH: 0.036 * S,
        crownCapH: 0.030 * S,
        valanceH: 0.038 * S,
        doorW, doorH, doorT, doorGap,
        stileW: 0.048 * S,
        hingeX: cabW * 0.5 - wallT * 0.55,
        hingeZ: cabD * 0.5 + 0.005 * S,
        openRad: openAmount * (maxOpenDeg * Math.PI / 180),
        maxOpenDeg,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_cab_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTrim = makeMat('mat_cab_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_cab_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_cab_steel', 'metal_hardware', { color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85 });
    const matCeramic = makeMat('mat_cab_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.36, metalness: 0.04 });
    const matDishAccent = makeMat('mat_cab_dish_accent', 'cloth_accent', { color: pal.dishAccent, roughness: 0.42, metalness: 0.04 });
    const matCork = makeMat('mat_cab_cork', 'secondary_trim', { color: '#B6895B', roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_cab_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cab_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ATELIER CABINETRY', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 20px monospace';
        ctx.fillText('WALL UNIT · MAX 45 KG', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
        if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
        if (matByName.mat_cab_steel) matByName.mat_cab_steel.color.set(p.steel);
        if (matByName.mat_cab_ceramic) matByName.mat_cab_ceramic.color.set(p.ceramic);
        if (matByName.mat_cab_dish_accent) matByName.mat_cab_dish_accent.color.set(p.dishAccent);
        if (matByName.mat_cab_led) {
            matByName.mat_cab_led.color.set(g);
            setDayEmissive(matByName.mat_cab_led, g, 0.22);
            setNightEmissive(matByName.mat_cab_led, g, 1.65);
        }
    });

    // 1. Primary Recessed Cabinet Carcass (true +Z cavity)
    const carcass = markNamedPart(makeMesh(
        'cabinet_carcass',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.innerD, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    carcass.position.set(0, L.carcassCenterY, 0);
    animGroup.add(carcass);

    // Side recessed decorative wainscot panels on +/-X outer faces
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `cabinet_side_wainscot_${tag}`,
            makeRecessedPanel(0.014 * S, L.cabH - 0.10 * S, L.cabD - 0.08 * S, 0.032 * S, 0.008 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.003 * S), L.carcassCenterY, 0);
        animGroup.add(sidePanel);
    }

    // 2. Stepped Crown Molding & Top-Down Detail
    const crownBaseY = L.baseY + L.cabH + L.crownBaseH * 0.5 - 0.006 * S;
    const crownBase = markNamedPart(makeMesh(
        'cabinet_crown_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.crownBaseH, L.cabD + 0.026 * S, 0.010 * S, 2, L.smooth)),
        matTrim
    ));
    crownBase.position.set(0, crownBaseY, 0.010 * S);

    const crownCapY = crownBaseY + L.crownBaseH * 0.5 + L.crownCapH * 0.5 - 0.005 * S;
    const crownCap = markNamedPart(makeMesh(
        'cabinet_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.064 * S, L.crownCapH, L.cabD + 0.050 * S, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    crownCap.position.set(0, crownCapY, 0.018 * S);

    const topCapY = crownCapY + L.crownCapH * 0.5;
    const topDustPanel = makeMesh(
        'cabinet_top_dust_panel',
        makeRoundedBox(L.cabW - 0.06 * S, 0.012 * S, L.cabD - 0.06 * S, 0.004 * S, 1, 2.5),
        matTrim
    );
    topDustPanel.position.set(0, topCapY + 0.002 * S, 0.004 * S);
    animGroup.add(crownBase, crownCap, topDustPanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const topBracket = makeMesh(
            `cabinet_top_bracket_${tag}`,
            makeRoundedBox(0.065 * S, 0.010 * S, 0.048 * S, 0.003 * S, 1, 2.6),
            matBrass
        );
        topBracket.position.set(sgn * (L.cabW * 0.34), topCapY + 0.006 * S, -L.cabD * 0.34);
        animGroup.add(topBracket);
    }

    // 3. Bottom Light Valance & Under-Cabinet LED Strip
    const valY = L.baseY - L.valanceH * 0.5 + 0.008 * S;
    const valanceFront = makeMesh(
        'cabinet_valance_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.valanceH, 0.024 * S, 0.007 * S, 2, L.smooth)),
        matTrim
    );
    valanceFront.position.set(0, valY, L.frontFaceZ - 0.004 * S);
    animGroup.add(valanceFront);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const valSide = makeMesh(
            `cabinet_valance_side_${tag}`,
            makeRoundedBox(0.022 * S, L.valanceH - 0.006 * S, L.cabD - 0.026 * S, 0.006 * S, 1, 2.5),
            matTrim
        );
        valSide.position.set(sgn * (L.cabW * 0.5 - 0.003 * S), valY + 0.003 * S, -0.012 * S);
        animGroup.add(valSide);
    }

    const underLedHousing = makeMesh(
        'cabinet_under_led_housing',
        makeRoundedBox(L.cabW * 0.72, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.6),
        matSteel
    );
    underLedHousing.position.set(0, L.baseY - 0.005 * S, L.frontFaceZ - 0.056 * S);
    const underLedStrip = markNamedPart(makeMesh(
        'cabinet_under_led_strip',
        makeRoundedBox(L.cabW * 0.68, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.6),
        matLed,
        false
    ));
    underLedStrip.position.set(0, L.baseY - 0.012 * S, L.frontFaceZ - 0.056 * S);
    animGroup.add(underLedHousing, underLedStrip);

    // 4. Interior Shelves, Support Pegs, Ceiling LED & Crockery
    const shelfD = L.innerD - 0.036 * S;
    const shelfT = 0.022 * S;
    const shelfZ = L.innerBackZ + shelfD * 0.5 - 0.004 * S;
    const shelfYs = [L.baseY + L.cabH * 0.36, L.baseY + L.cabH * 0.68];
    const botFloorY = L.baseY + L.wallT;

    shelfYs.forEach((sy, idx) => {
        const shelf = markNamedPart(makeMesh(
            `cabinet_shelf_${idx + 1}`,
            makeRoundedBox(L.innerW + 0.014 * S, shelfT, shelfD, 0.005 * S, 1, 2.6),
            matTrim
        ));
        shelf.position.set(0, sy, shelfZ);
        animGroup.add(shelf);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const peg = makeMesh(
                    `shelf_peg_${idx + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.014 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5),
                    matBrass
                );
                peg.position.set(sx * (L.innerW * 0.5 - 0.006 * S), sy - shelfT * 0.5 - 0.004 * S, shelfZ + sz * (shelfD * 0.32));
                animGroup.add(peg);
            }
        }
    });

    const intLed = makeMesh(
        'cabinet_interior_led',
        makeRoundedBox(L.innerW * 0.72, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.6),
        matLed,
        false
    );
    intLed.position.set(0, L.baseY + L.cabH - L.wallT - 0.004 * S, L.frontFaceZ - 0.055 * S);
    animGroup.add(intLed);

    // Bottom interior shelf crockery: 3 stacked plates (left) + 2 nested bowls (right)
    const rPlate = Math.min(0.11 * S, L.innerW * 0.14);
    const plateGeo = makeLatheProfile([
        [0, 0], [rPlate * 0.65, 0], [rPlate, 0.018 * S],
        [rPlate * 0.94, 0.022 * S], [rPlate * 0.60, 0.007 * S], [0, 0.007 * S]
    ], 14);
    for (let i = 0; i < 3; i++) {
        const plate = makeMesh(`interior_plate_${i + 1}`, plateGeo, matCeramic);
        plate.position.set(-L.innerW * 0.24 + (rand() - 0.5) * 0.006 * S, botFloorY - 0.003 * S + i * 0.016 * S, shelfZ + 0.01 * S);
        animGroup.add(plate);
    }
    plateGeo.dispose();

    const rBowl = Math.min(0.072 * S, L.innerW * 0.10);
    const bowlGeo = makeLatheProfile([
        [0, 0], [rBowl * 0.55, 0], [rBowl * 0.95, 0.032 * S], [rBowl, 0.056 * S],
        [rBowl * 0.88, 0.056 * S], [rBowl * 0.78, 0.014 * S], [0, 0.012 * S]
    ], 14);
    for (let i = 0; i < 2; i++) {
        const bowl = makeMesh(`interior_bowl_${i + 1}`, bowlGeo, i === 0 ? matDishAccent : matCeramic);
        bowl.position.set(L.innerW * 0.22, botFloorY - 0.003 * S + i * 0.028 * S, shelfZ + 0.012 * S);
        animGroup.add(bowl);
    }
    bowlGeo.dispose();

    // Middle shelf props: ceramic pitcher + 2 glass spice jars with cork lids
    const midTopY = shelfYs[0] + shelfT * 0.5 - 0.003 * S;
    const rPitcher = Math.min(0.058 * S, L.innerW * 0.08);
    const pitcherGeo = makeLatheProfile([
        [0, 0], [rPitcher * 0.78, 0], [rPitcher, 0.055 * S], [rPitcher * 0.85, 0.11 * S],
        [rPitcher * 0.58, 0.14 * S], [rPitcher * 0.68, 0.165 * S], [0, 0.165 * S]
    ], 12);
    const pitcher = makeMesh('interior_ceramic_pitcher', pitcherGeo, matCeramic);
    pitcher.position.set(-L.innerW * 0.26, midTopY, shelfZ);
    animGroup.add(pitcher);
    pitcherGeo.dispose();

    const rJar = 0.034 * S;
    const jarGeo = makeLatheProfile([
        [0, 0], [rJar, 0], [rJar, 0.088 * S], [rJar * 0.74, 0.105 * S], [0, 0.105 * S]
    ], 10);
    const corkGeo = makeLatheProfile([
        [0, 0], [rJar * 0.68, 0], [rJar * 0.78, 0.026 * S], [0, 0.026 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const jx = L.innerW * (0.08 + i * 0.18);
        const jz = shelfZ + (i === 0 ? 0.018 * S : -0.014 * S);
        const jar = makeMesh(`interior_spice_jar_${i + 1}`, jarGeo, matGlass, false);
        jar.position.set(jx, midTopY, jz);
        const spiceCore = makeMesh(`interior_spice_fill_${i + 1}`, new THREE.CylinderGeometry(rJar * 0.82, rJar * 0.82, 0.068 * S, 8), i === 0 ? matDishAccent : matBrass);
        spiceCore.position.set(jx, midTopY + 0.038 * S, jz);
        const cork = makeMesh(`interior_spice_cork_${i + 1}`, corkGeo, matCork);
        cork.position.set(jx, midTopY + 0.098 * S, jz);
        animGroup.add(jar, spiceCore, cork);
    }
    jarGeo.dispose();
    corkGeo.dispose();

    // Top shelf props: 2 lidded canisters
    const highTopY = shelfYs[1] + shelfT * 0.5 - 0.003 * S;
    const rCan = Math.min(0.052 * S, L.innerW * 0.075);
    const canGeo = makeLatheProfile([
        [0, 0], [rCan, 0], [rCan, 0.12 * S], [rCan * 0.92, 0.132 * S], [0, 0.132 * S]
    ], 12);
    for (const [idx, sx] of [-1, 1].entries()) {
        const can = makeMesh(`interior_canister_${idx + 1}`, canGeo, idx === 0 ? matCeramic : matDishAccent);
        can.position.set(sx * L.innerW * 0.22, highTopY, shelfZ);
        can.rotation.y = (rand() - 0.5) * 0.25;
        const knob = makeMesh(`interior_canister_knob_${idx + 1}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
        knob.position.set(sx * L.innerW * 0.22, highTopY + 0.140 * S, shelfZ);
        animGroup.add(can, knob);
    }
    canGeo.dispose();

    // 5. Rear French Cleat Mounting System & Service Panel (Back 3/4 Polish)
    for (const [idx, yFrac] of [0.22, 0.78].entries()) {
        const cleat = markNamedPart(makeMesh(
            `rear_french_cleat_${idx + 1}`,
            makeRoundedBox(L.cabW - 0.10 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.6),
            matSteel
        ));
        cleat.position.set(0, L.baseY + L.cabH * yFrac, L.backFaceZ - 0.007 * S);
        animGroup.add(cleat);
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(
                `rear_anchor_bolt_${idx + 1}_${sx > 0 ? 'l' : 'r'}`,
                new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 6),
                matBrass
            );
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(sx * (L.cabW * 0.34), L.baseY + L.cabH * yFrac, L.backFaceZ - 0.015 * S);
            animGroup.add(bolt);
        }
    }

    const rearServicePanel = makeMesh(
        'rear_service_panel',
        makeRecessedPanel(L.cabW * 0.54, L.cabH * 0.32, 0.016 * S, 0.026 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
        matTrim
    );
    rearServicePanel.position.set(0, L.carcassCenterY, L.backFaceZ - 0.008 * S);

    const rearJunctionBox = makeMesh(
        'rear_led_junction_box',
        makeRoundedBox(0.095 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5),
        matSteel
    );
    rearJunctionBox.position.set(-L.cabW * 0.14, L.carcassCenterY, L.backFaceZ - 0.016 * S);

    const rearPlaque = makeMesh(
        'rear_spec_plaque',
        makeRoundedBox(0.14 * S, 0.072 * S, 0.010 * S, 0.003 * S, 1, 2.6),
        matBrass
    );
    mountOnBounds(rearPlaque, rearServicePanel, '-z', 0.001 * S, [L.cabW * 0.12, 0, 0], animGroup);
    mountSurfaceDecal('rear_spec_plaque_decal', rearPlaque, matPlaqueDecal, [0.126 * S, 0.062 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    animGroup.add(rearServicePanel, rearJunctionBox);

    // 6. Articulated Double Shaker Glass Doors (Zeroed Pivots + Offset Groups)
    const buildCabinetDoor = (side) => {
        const isLeft = side === 'l';
        const sgn = isLeft ? 1 : -1;
        const pivotName = `door_${side}_pivot`;
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, L.carcassCenterY, L.hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, L.maxOpenDeg] : [-L.maxOpenDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
            rot: [0, sgn * L.openRad, 0]
        });

        const cx = -sgn * (L.doorW * 0.5);
        const cz = L.doorT * 0.5;
        const innerPaneW = L.doorW - L.stileW * 2;
        const innerPaneH = L.doorH - L.stileW * 2;

        // 4 Shaker stiles & rails
        const stileOuter = markNamedPart(makeMesh(
            `door_${side}_stile_outer`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.doorH, L.doorT, 0.007 * S, 2, L.smooth)),
            matWood
        ));
        stileOuter.position.set(cx + sgn * (L.doorW * 0.5 - L.stileW * 0.5), 0, cz);

        const stileInner = makeMesh(
            `door_${side}_stile_inner`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.doorH, L.doorT, 0.007 * S, 2, L.smooth)),
            matWood
        );
        stileInner.position.set(cx - sgn * (L.doorW * 0.5 - L.stileW * 0.5), 0, cz);

        const railTop = makeMesh(
            `door_${side}_rail_top`,
            bakeConvexEdgeHighlight(makeRoundedBox(innerPaneW + 0.008 * S, L.stileW, L.doorT - 0.002 * S, 0.006 * S, 2, L.smooth)),
            matWood
        );
        railTop.position.set(cx, L.doorH * 0.5 - L.stileW * 0.5, cz);

        const railBot = makeMesh(
            `door_${side}_rail_bot`,
            bakeConvexEdgeHighlight(makeRoundedBox(innerPaneW + 0.008 * S, L.stileW, L.doorT - 0.002 * S, 0.006 * S, 2, L.smooth)),
            matWood
        );
        railBot.position.set(cx, -L.doorH * 0.5 + L.stileW * 0.5, cz);

        // Glass pane + offset mullions (zero Z-fighting)
        const glassPane = makeMesh(
            `door_${side}_glass`,
            makeRoundedBox(innerPaneW + 0.012 * S, innerPaneH + 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.6),
            matGlass,
            false
        );
        glassPane.position.set(cx, 0, cz - 0.002 * S);

        const mullionH = makeMesh(
            `door_${side}_mullion_h`,
            makeRoundedBox(innerPaneW + 0.008 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.5),
            matTrim
        );
        mullionH.position.set(cx, 0, cz + 0.005 * S);

        const mullionV = makeMesh(
            `door_${side}_mullion_v`,
            makeRoundedBox(0.016 * S, innerPaneH + 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matTrim
        );
        mullionV.position.set(cx, 0, cz - 0.007 * S);

        // Brass barrel hinges on outer hinge edge
        for (const [hIdx, hy] of [-L.doorH * 0.34, L.doorH * 0.34].entries()) {
            const hingeBarrel = makeMesh(
                `door_${side}_hinge_${hIdx + 1}`,
                new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.044 * S, 8),
                matBrass
            );
            hingeBarrel.position.set(sgn * 0.002 * S, hy, 0.002 * S);
            doorOff.add(hingeBarrel);
        }

        // Chunky brass cabinet pull handle on inner stile
        const handleX = cx - sgn * (L.doorW * 0.5 - L.stileW * 0.5);
        const handleY = -L.doorH * 0.24;
        const handleH = 0.13 * S;
        const handleBar = markNamedPart(makeMesh(
            `door_${side}_handle`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, handleH, 0.016 * S, 0.006 * S, 2, 2.5)),
            matBrass
        ));
        handleBar.position.set(handleX, handleY, L.doorT + 0.024 * S);
        for (const [sIdx, sy] of [-handleH * 0.38, handleH * 0.38].entries()) {
            const standoff = makeMesh(
                `door_${side}_handle_post_${sIdx + 1}`,
                new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.028 * S, 8),
                matBrass
            );
            standoff.rotation.x = Math.PI * 0.5;
            standoff.position.set(handleX, handleY + sy, L.doorT + 0.010 * S);
            doorOff.add(standoff);
        }

        doorOff.add(stileOuter, stileInner, railTop, railBot, glassPane, mullionH, mullionV, handleBar);
        return doorOff;
    };

    const doorLOff = buildCabinetDoor('l');
    const doorROff = buildCabinetDoor('r');

    // 7. Optional Under-Cabinet Brass Utensil Rail & Hanging Mugs (Structure Knob)
    if (hasUnderRail) {
        const railSpan = L.cabW * 0.76;
        const railY = L.baseY - 0.056 * S;
        const railZ = -L.cabD * 0.12;
        const rRod = 0.009 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (railSpan * 0.5);
            const flange = makeMesh(
                `under_rail_flange_${tag}`,
                new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.014 * S, 8),
                matBrass
            );
            flange.position.set(bx, L.baseY + 0.002 * S, railZ);
            animGroup.add(flange);
            makeStrutBetween(`under_rail_bracket_${tag}`, [bx, L.baseY + 0.006 * S, railZ], [bx, railY, railZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        }

        makeStrutBetween('under_rail_rod', [-railSpan * 0.5 - 0.02 * S, railY, railZ], [railSpan * 0.5 + 0.02 * S, railY, railZ], rRod, matBrass, { parent: animGroup, embed: 0.004 * S });

        const rMug = 0.036 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [rMug * 0.88, 0], [rMug, 0.074 * S],
            [rMug * 0.86, 0.074 * S], [rMug * 0.80, 0.012 * S], [0, 0.012 * S]
        ], 12);

        const hookXs = [-railSpan * 0.30, 0, railSpan * 0.30];
        hookXs.forEach((hx, idx) => {
            const hook = makeMesh(
                `under_rail_hook_${idx + 1}`,
                makeTaperedTube([[0, 0.010 * S, 0], [0, -0.028 * S, 0], [0, -0.042 * S, 0.014 * S]], 0.004 * S, 8, 6),
                matBrass
            );
            hook.position.set(hx, railY, railZ);
            animGroup.add(hook);

            if (idx !== 1) {
                const mugMat = idx === 0 ? matCeramic : matDishAccent;
                const mug = markNamedPart(makeMesh(`hanging_mug_${idx === 0 ? 'l' : 'r'}`, mugGeo, mugMat));
                mug.position.set(hx, railY - 0.088 * S, railZ + 0.034 * S);
                mug.rotation.set(0.18, (idx === 0 ? 0.25 : -0.25), 0);
                const handleLoop = makeMesh(
                    `hanging_mug_handle_${idx === 0 ? 'l' : 'r'}`,
                    makeTaperedTube([
                        [0, 0.056 * S, -rMug * 0.85],
                        [0, 0.060 * S, -rMug * 1.48],
                        [0, 0.024 * S, -rMug * 1.42],
                        [0, 0.022 * S, -rMug * 0.85]
                    ], 0.006 * S, 10, 6),
                    mugMat
                );
                mug.add(handleLoop);
                animGroup.add(mug);
            } else {
                const ladleHandle = makeMesh(
                    'hanging_wooden_spoon',
                    makeRoundedBox(0.018 * S, 0.082 * S, 0.010 * S, 0.004 * S, 1, 2.5),
                    matWood
                );
                ladleHandle.position.set(hx, railY - 0.072 * S, railZ + 0.012 * S);
                const ladleBowl = makeMesh(
                    'hanging_wooden_spoon_bowl',
                    makeRoundedBox(0.042 * S, 0.052 * S, 0.016 * S, 0.010 * S, 2, 2.2),
                    matWood
                );
                ladleBowl.position.set(hx, railY - 0.118 * S, railZ + 0.014 * S);
                animGroup.add(ladleHandle, ladleBowl);
            }
        });
        mugGeo.dispose();
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('interior_socket', animGroup, [0, botFloorY, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [0, midTopY, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, highTopY, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, topCapY + 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, L.carcassCenterY, L.backFaceZ - 0.016 * S], [0, Math.PI, 0], { accepts: ['prop_small'], provides: 'prop_small' });

    addAutoCollider(carcass, { name: 'col_cabinet_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorROff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}