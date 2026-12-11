// Asset: champion_boxing_glove | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Sculpted vinyl_chibi championship boxing glove with thumb lock, piping, dual closures & skinned lanyard

export const meta = {
    id: 'champion_boxing_glove',
    name: 'Champion Boxing Glove',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'impact_striker', 'energy_core'],
    sceneTags: ['weapon', 'boxing', 'glove', 'melee', 'sport', 'fighter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_champ', options: ['crimson_champ', 'cobalt_ring', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        paddingBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        closureStyle: { type: 'select', group: 'structure', default: 'velcro_strap', options: ['velcro_strap', 'pro_lace'] },
        hasWristLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Title Glove', values: { colorway: 'crimson_champ', accentColor: '', paddingBulk: 1.0, scale: 1.0, closureStyle: 'velcro_strap', hasWristLanyard: true, nightMode: false } },
        compact_min: { label: '10oz Speed Glove', values: { colorway: 'cobalt_ring', accentColor: '', paddingBulk: 0.85, scale: 0.88, closureStyle: 'velcro_strap', hasWristLanyard: false, nightMode: false } },
        grand_max: { label: '16oz Heavyweight Pro', values: { colorway: 'obsidian_gold', accentColor: '', paddingBulk: 1.2, scale: 1.16, closureStyle: 'pro_lace', hasWristLanyard: true, nightMode: false } },
        night_or_state: { label: 'Neon Ring Edition', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', paddingBulk: 1.05, scale: 1.0, closureStyle: 'velcro_strap', hasWristLanyard: true, nightMode: true } },
        alt_silhouette: { label: 'Classic Lace-Up', values: { colorway: 'crimson_champ', accentColor: '#FF9E2C', paddingBulk: 1.1, scale: 1.04, closureStyle: 'pro_lace', hasWristLanyard: false, nightMode: false } }
    },
    relatedAssets: ['heavy_punching_bag', 'championship_boxing_belt', 'boxing_headgear_guard', 'ring_corner_bell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeImplicitBlob, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_champ', 'cobalt_ring', 'obsidian_gold'], 'crimson_champ');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const paddingBulk = clamp(options.paddingBulk, 0.85, 1.2, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const closureStyle = pick(options.closureStyle, ['velcro_strap', 'pro_lace'], 'velcro_strap');
    const hasWristLanyard = options.hasWristLanyard !== undefined ? Boolean(options.hasWristLanyard) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, paddingBulk, scale: S, closureStyle, hasWristLanyard, nightMode });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        crimson_champ: { leather: '#C93B4B', trim: '#FFF6E5', cloth: '#2E333B', metal: '#D4A24C', glow: '#FF9E2C', badgeBg: '#1E222A' },
        cobalt_ring: { leather: '#2F6FD6', trim: '#EEF5FB', cloth: '#252B36', metal: '#B8C4D0', glow: '#00E5FF', badgeBg: '#182234' },
        obsidian_gold: { leather: '#2E333B', trim: '#D4A24C', cloth: '#1D2026', metal: '#D4A24C', glow: '#F2A93B', badgeBg: '#14171D' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_champ;
    const glowHex = resolveHex(accentColor, pal.glow);

    const B = paddingBulk;
    const L = strictLayout({
        S,
        B,
        cuffBotY: -0.215 * S,
        cuffTopY: -0.042 * S,
        cuffMidY: -0.128 * S,
        rCuffBot: 0.068 * S,
        rCuffMid: 0.064 * S,
        rCuffTop: 0.068 * S,
        cuffScaleX: 1.08,
        cuffScaleZ: 0.86,
        cuffFrontZ: 0.064 * S * 0.86,
        knuckleTopY: (0.175 + 0.072 * B) * S,
        rPiping: 0.0085 * S,
        rGripBar: 0.017 * S,
        rEyelet: 0.008 * S,
        rRivet: 0.009 * S
    });

    const matLeather = makeMat('mat_glove_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.44, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_glove_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_glove_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_glove_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEmissive = makeMat('mat_glove_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_champ;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_glove_leather) matByName.mat_glove_leather.color.set(p.leather);
        if (matByName.mat_glove_trim) matByName.mat_glove_trim.color.set(p.trim);
        if (matByName.mat_glove_cloth) matByName.mat_glove_cloth.color.set(p.cloth);
        if (matByName.mat_glove_metal) matByName.mat_glove_metal.color.set(p.metal);
        if (matByName.mat_glove_emissive) {
            matByName.mat_glove_emissive.color.set(g);
            setDayEmissive(matByName.mat_glove_emissive, g, 0.22);
            setNightEmissive(matByName.mat_glove_emissive, g, 1.45);
        }
    });

    // 1. Primary Sculpted Fist & Knuckle Dome
    const fistGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { pos: [0, 0.125 * S, 0.024 * S * B], rx: 0.106 * S * B, ry: 0.110 * S * B, rz: 0.094 * S * B },
        { a: [-0.042 * S * B, 0.172 * S, 0.018 * S * B], b: [0.042 * S * B, 0.172 * S, 0.018 * S * B], r0: 0.068 * S * B, r1: 0.068 * S * B },
        { a: [0, -0.028 * S, 0.006 * S], b: [0, 0.082 * S, 0.016 * S * B], r0: 0.064 * S, r1: 0.084 * S * B },
        { a: [-0.036 * S * B, 0.118 * S, -0.056 * S * B], b: [0.036 * S * B, 0.118 * S, -0.056 * S * B], r0: 0.044 * S * B, r1: 0.044 * S * B },
        { op: 'sub', pos: [0, 0.028 * S, -0.094 * S * B], rx: 0.066 * S * B, ry: 0.038 * S, rz: 0.042 * S * B }
    ], { resolution: 22, blend: 0.038 * S, creaseAO: 0.18 }), 0.08);
    const fistMesh = markNamedPart(makeMesh('glove_fist_dome', fistGeo, matLeather));
    animGroup.add(fistMesh);
    fistGeo.dispose();

    // 2. Layered Dorsal Knuckle Bolster & Palm Cushions
    const knucklePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S * B, 0.072 * S * B, 0.036 * S, 0.018 * S, 2, 2.5));
    const knucklePad = markNamedPart(makeMesh('glove_knuckle_bolster', knucklePadGeo, matLeather));
    knucklePad.position.set(0, 0.168 * S, 0.078 * S * B);
    knucklePad.rotation.x = -0.34;
    animGroup.add(knucklePad);
    knucklePadGeo.dispose();

    const palmBolsterGeo = makeRoundedBox(0.118 * S * B, 0.068 * S, 0.044 * S, 0.016 * S, 2, 2.4);
    const palmBolster = markNamedPart(makeMesh('glove_palm_bolster', palmBolsterGeo, matCloth));
    palmBolster.position.set(-0.008 * S, 0.028 * S, -0.054 * S * B);
    palmBolster.rotation.x = 0.18;
    animGroup.add(palmBolster);
    palmBolsterGeo.dispose();

    const gripBarGeo = makeTaperedTube([
        [-0.066 * S * B, 0.078 * S, -0.056 * S * B],
        [0, 0.074 * S, -0.066 * S * B],
        [0.062 * S * B, 0.078 * S, -0.054 * S * B]
    ], [L.rGripBar * 0.85, L.rGripBar, L.rGripBar * 0.85], 12, 10, { capEnds: true });
    const gripBar = markNamedPart(makeMesh('glove_grip_bar', gripBarGeo, matTrim));
    animGroup.add(gripBar);
    gripBarGeo.dispose();

    // Breathable palm ventilation grommets (back_34 detail)
    const ventGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rEyelet * 1.15, -0.004 * S], [L.rEyelet * 1.15, 0.004 * S],
        [L.rEyelet * 0.65, 0.005 * S], [0, 0.001 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const vx = (-0.036 + i * 0.024) * S * B;
        const vy = (0.018 + (i % 2) * 0.018) * S;
        const vent = makeMesh(`glove_palm_vent_${i}`, ventGeo, matMetal);
        vent.position.set(vx, vy, -0.074 * S * B);
        vent.rotation.x = -Math.PI * 0.5 + 0.18;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // 3. Sculpted Thumb Pod & Anti-Thumbing Lock Bridge
    const thumbGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0.062 * S, -0.018 * S, -0.008 * S],
        [0.104 * S * B, 0.038 * S, -0.026 * S * B],
        [0.102 * S * B, 0.098 * S, -0.048 * S * B],
        [0.068 * S * B, 0.130 * S, -0.056 * S * B]
    ], [0.034 * S, 0.046 * S * B, 0.044 * S * B, 0.032 * S * B], 14, 12, { capEnds: true }), 0.08);
    const thumbMesh = markNamedPart(makeMesh('glove_thumb_pod', thumbGeo, matLeather));
    animGroup.add(thumbMesh);
    thumbGeo.dispose();

    const thumbBridge = markNamedPart(makeStrutBetween(
        'glove_thumb_bridge',
        [0.066 * S * B, 0.126 * S, -0.052 * S * B],
        [0.038 * S * B, 0.142 * S, -0.022 * S * B],
        [0.016 * S, 0.018 * S],
        matTrim,
        { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    ));

    // 4. Contrast Leather Seam Piping
    const pipingMainGeo = makeTaperedTube([
        [-0.070 * S, -0.030 * S, -0.006 * S],
        [-0.098 * S * B, 0.065 * S, -0.004 * S],
        [-0.086 * S * B, 0.170 * S, -0.002 * S],
        [0, 0.218 * S + 0.024 * S * B, -0.002 * S],
        [0.086 * S * B, 0.170 * S, -0.002 * S],
        [0.096 * S * B, 0.070 * S, -0.006 * S],
        [0.070 * S, -0.030 * S, -0.006 * S]
    ], L.rPiping, 24, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('glove_piping_main', pipingMainGeo, matTrim)));
    pipingMainGeo.dispose();

    const pipingThumbGeo = makeTaperedTube([
        [0.058 * S, -0.026 * S, -0.026 * S],
        [0.086 * S * B, 0.040 * S, -0.056 * S * B],
        [0.078 * S * B, 0.112 * S, -0.074 * S * B]
    ], L.rPiping * 0.88, 12, 8, { capEnds: true });
    animGroup.add(makeMesh('glove_piping_thumb', pipingThumbGeo, matTrim));
    pipingThumbGeo.dispose();

    // 5. Recessed Sculpted Wrist Cuff & Plush Inner Liner
    const cuffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cuffTopY - 0.022 * S],
        [L.rCuffTop * 0.72, L.cuffTopY - 0.022 * S],
        [L.rCuffBot * 0.76, L.cuffBotY + 0.018 * S],
        [L.rCuffBot * 0.88, L.cuffBotY],
        [L.rCuffBot, L.cuffBotY + 0.010 * S],
        [L.rCuffBot * 1.03, L.cuffBotY + 0.042 * S],
        [L.rCuffMid, L.cuffMidY],
        [L.rCuffTop * 1.02, L.cuffTopY - 0.012 * S],
        [L.rCuffTop * 0.88, L.cuffTopY + 0.016 * S],
        [0, L.cuffTopY + 0.016 * S]
    ], 24, [L.cuffScaleX, 1.0, L.cuffScaleZ]), 0.10);
    const cuffMesh = markNamedPart(makeMesh('glove_wrist_cuff', cuffGeo, matLeather));
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const linerGeo = makeLatheProfile([
        [0, L.cuffTopY - 0.028 * S],
        [L.rCuffTop * 0.68, L.cuffTopY - 0.028 * S],
        [L.rCuffBot * 0.72, L.cuffBotY + 0.014 * S],
        [L.rCuffBot * 0.82, L.cuffBotY + 0.004 * S],
        [L.rCuffBot * 0.76, L.cuffBotY + 0.022 * S],
        [0, L.cuffBotY + 0.022 * S]
    ], 18, [L.cuffScaleX, 1.0, L.cuffScaleZ]);
    animGroup.add(makeMesh('glove_cuff_liner', linerGeo, matCloth));
    linerGeo.dispose();

    // Cuff top collar & bottom hem piping rings
    const ringPts = (yPos, rBase) => {
        const pts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            pts.push([Math.cos(a) * rBase * L.cuffScaleX, yPos, Math.sin(a) * rBase * L.cuffScaleZ]);
        }
        return pts;
    };
    const collarGeo = makeTaperedTube(ringPts(L.cuffTopY - 0.006 * S, L.rCuffTop * 1.04), 0.011 * S, 24, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('glove_cuff_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const hemGeo = makeTaperedTube(ringPts(L.cuffBotY + 0.009 * S, L.rCuffBot * 1.01), 0.0095 * S, 24, 8, { closed: true });
    animGroup.add(makeMesh('glove_cuff_hem_trim', hemGeo, matTrim));
    hemGeo.dispose();

    // 6. Dorsal Championship Patch, Knuckle Medallion & 512px Decals
    const dorsalPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S * B, 0.088 * S * B, 0.016 * S, 0.014 * S, 2, 2.6));
    const dorsalPlate = markNamedPart(makeMesh('glove_dorsal_emblem_plate', dorsalPlateGeo, matTrim));
    dorsalPlate.position.set(0, 0.095 * S, 0.098 * S * B);
    dorsalPlate.rotation.x = -0.10;
    animGroup.add(dorsalPlate);
    dorsalPlateGeo.dispose();

    const knuckleDecalMat = makeCanvasDecal('mat_glove_knuckle_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? w * 0.28 : w * 0.12;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });
    mountSurfaceDecal('glove_knuckle_decal', dorsalPlate, knuckleDecalMat, [0.068 * S * B, 0.068 * S * B], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cuffPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.054 * S, 0.016 * S, 0.008 * S, 2, 2.5));
    const cuffPatch = markNamedPart(makeMesh('glove_cuff_badge_plate', cuffPatchGeo, matTrim));
    cuffPatch.position.set(0, L.cuffMidY, L.cuffFrontZ + 0.007 * S);
    animGroup.add(cuffPatch);
    cuffPatchGeo.dispose();

    const cuffDecalMat = makeCanvasDecal('mat_glove_cuff_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHAMPION', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('PRO 16OZ', w * 0.5, h * 0.72, w - 72);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.12 });
    mountSurfaceDecal('glove_cuff_badge_decal', cuffPatch, cuffDecalMat, [0.084 * S, 0.042 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const riv = makeMesh(`glove_cuff_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        riv.position.set(sx * 0.056 * S, L.cuffMidY, L.cuffFrontZ + 0.005 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 7. Localized Championship Energy Crest Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cuffTopY - 0.006 * S, L.cuffFrontZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('glove_crest_core_stud', studGeo, matEmissive, false));
    studGeo.dispose();

    // 8. Structure Variant: Velcro Wrap Strap vs. Pro Lace-Up Closure
    if (closureStyle === 'velcro_strap') {
        const strapPts = [];
        for (let i = 0; i <= 18; i++) {
            const a = -Math.PI * 0.85 + (i / 18) * (Math.PI * 1.78);
            strapPts.push([
                Math.cos(a) * L.rCuffMid * 1.09 * L.cuffScaleX,
                L.cuffMidY,
                Math.sin(a) * L.rCuffMid * 1.09 * L.cuffScaleZ
            ]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.028 * S, 24, 8, {
            profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0], capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('glove_velcro_wrap', strapGeo, matLeather)));
        strapGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.018 * S, 0.008 * S, 2, 2.5));
        const tabMesh = markNamedPart(makeMesh('glove_velcro_tab', tabGeo, matCloth));
        tabMesh.position.set(0.012 * S, L.cuffMidY, -L.cuffFrontZ - 0.012 * S);
        animGroup.add(tabMesh);
        tabGeo.dispose();

        const tabAccentGeo = makeRoundedBox(0.032 * S, 0.010 * S, 0.008 * S, 0.003 * S, 2, 2.4);
        const tabAccent = makeMesh('glove_velcro_accent', tabAccentGeo, matEmissive, false);
        tabAccent.position.set(0.012 * S, L.cuffMidY, -L.cuffFrontZ - 0.021 * S);
        animGroup.add(tabAccent);
        tabAccentGeo.dispose();

        const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
        const dRing = makeMesh('glove_velcro_buckle', dRingGeo, matMetal);
        dRing.position.set(-L.rCuffMid * 1.12 * L.cuffScaleX, L.cuffMidY, -0.012 * S);
        dRing.rotation.y = Math.PI * 0.5;
        animGroup.add(dRing);
        dRingGeo.dispose();
    } else {
        const placketGeo = makeRecessedPanel(0.056 * S, 0.132 * S, 0.018 * S, 0.009 * S, 0.008 * S, 0.004 * S, { face: '-z' });
        const placket = markNamedPart(makeMesh('glove_lace_placket', placketGeo, matCloth));
        placket.position.set(0, L.cuffMidY, -L.cuffFrontZ - 0.002 * S);
        animGroup.add(placket);
        placketGeo.dispose();

        const eyeletGeo = new THREE.TorusGeometry(0.0065 * S, 0.0024 * S, 6, 10);
        const rowYs = [-0.080, -0.112, -0.144, -0.176].map((v) => v * S);
        for (let i = 0; i < rowYs.length; i++) {
            const ry = rowYs[i];
            for (const sx of [-1, 1]) {
                const eye = makeMesh(`glove_lace_eyelet_${sx > 0 ? 'l' : 'r'}_${i}`, eyeletGeo, matMetal);
                eye.position.set(sx * 0.022 * S, ry, -L.cuffFrontZ - 0.010 * S);
                animGroup.add(eye);
            }
            if (i < rowYs.length - 1) {
                const nextY = rowYs[i + 1];
                const laceA = makeTaperedTube([
                    [-0.022 * S, ry, -L.cuffFrontZ - 0.011 * S],
                    [0, (ry + nextY) * 0.5, -L.cuffFrontZ - 0.017 * S],
                    [0.022 * S, nextY, -L.cuffFrontZ - 0.011 * S]
                ], 0.0045 * S, 8, 6, { capEnds: true });
                animGroup.add(makeMesh(`glove_lace_cord_a_${i}`, laceA, matTrim));
                laceA.dispose();

                const laceB = makeTaperedTube([
                    [0.022 * S, ry, -L.cuffFrontZ - 0.011 * S],
                    [0, (ry + nextY) * 0.5, -L.cuffFrontZ - 0.020 * S],
                    [-0.022 * S, nextY, -L.cuffFrontZ - 0.011 * S]
                ], 0.0045 * S, 8, 6, { capEnds: true });
                animGroup.add(makeMesh(`glove_lace_cord_b_${i}`, laceB, matTrim));
                laceB.dispose();
            }
        }
        eyeletGeo.dispose();

        const knotGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const knot = makeMesh('glove_lace_knot', knotGeo, matTrim);
        knot.position.set(0, L.cuffBotY + 0.028 * S, -L.cuffFrontZ - 0.016 * S);
        animGroup.add(knot);
        knotGeo.dispose();
    }

    // 9. Optional Skinned Wrist Lanyard / Hanging Lace Loop
    if (hasWristLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
        const loopRing = makeMesh('glove_lanyard_ring', ringGeo, matMetal);
        loopRing.position.set(-L.rCuffBot * 0.96 * L.cuffScaleX, L.cuffBotY + 0.014 * S, -0.010 * S);
        loopRing.rotation.y = Math.PI * 0.5;
        animGroup.add(loopRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [
            -L.rCuffBot * 0.98 * L.cuffScaleX, L.cuffBotY + 0.008 * S, -0.010 * S
        ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const lanyard = makeSkinnedTube('glove_wrist_lanyard', [
            [0, 0, 0],
            [-0.010 * S, -0.056 * S, -0.008 * S],
            [-0.016 * S, -0.118 * S, -0.014 * S]
        ], [0.009 * S, 0.012 * S, 0.006 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 10. Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.knuckleTopY + 0.010 * S, 0.018 * S * B], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_glove_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}