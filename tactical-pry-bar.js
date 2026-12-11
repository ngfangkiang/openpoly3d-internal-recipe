// Asset: tactical_pry_bar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'tactical_pry_bar',
    name: 'Tactical Pry Bar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'breaching_tool', 'pry_hook'],
    sceneTags: ['weapon', 'tool', 'pry_bar', 'crowbar', 'tactical', 'breaching', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_ops', options: ['tactical_ops', 'rescue_hazard', 'cobalt_breach'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.44, max: 0.80, step: 0.06 },
        hookSpread: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.26, step: 0.03 },
        hasHandGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Breacher', values: { finish: 'tactical_ops', accentColor: '', shaftLength: 0.62, hookSpread: 0.20, hasHandGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Entry Bar', values: { finish: 'cobalt_breach', accentColor: '', shaftLength: 0.44, hookSpread: 0.14, hasHandGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Halligan Ram', values: { finish: 'rescue_hazard', accentColor: '', shaftLength: 0.80, hookSpread: 0.26, hasHandGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Breacher', values: { finish: 'tactical_ops', accentColor: '#00E5FF', shaftLength: 0.68, hookSpread: 0.20, hasHandGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Crowbar', values: { finish: 'rescue_hazard', accentColor: '#FF9E2C', shaftLength: 0.56, hookSpread: 0.23, hasHandGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_breaching_hammer', 'spec_ops_combat_knife', 'tactical_kevlar_helmet', 'military_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_ops', 'rescue_hazard', 'cobalt_breach'], 'tactical_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.44, 0.80, 0.62);
    const hookSpread = clamp(options.hookSpread, 0.14, 0.26, 0.20);
    const hasHandGuard = options.hasHandGuard !== undefined ? Boolean(options.hasHandGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, hookSpread, hasHandGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: finish === 'tactical_ops' ? 'epic' : 'rare'
    });

    const PALETTES = {
        tactical_ops: { coat: '#3E4652', steel: '#B4C0CC', core: '#272C34', grip: '#2C3038', cord: '#4D5B45', stripe: '#E8A838', glow: '#38E878' },
        rescue_hazard: { coat: '#C93B4B', steel: '#C2CDD8', core: '#2E333B', grip: '#252830', cord: '#D4A24C', stripe: '#F2C14E', glow: '#FF9E2C' },
        cobalt_breach: { coat: '#2F5FA8', steel: '#BCC8D6', core: '#242A36', grip: '#292D36', cord: '#3A4A62', stripe: '#7CC6FE', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.23 * S,
        rGrip: 0.026 * S,
        shaftLen: shaftLength * S,
        shaftThickX: 0.044 * S,
        shaftDepthZ: 0.056 * S,
        hookSpan: hookSpread * S,
        collarThickX: 0.064 * S,
        collarDepthZ: 0.078 * S,
        collarH: 0.062 * S,
        rBolt: 0.0085 * S,
        rRing: 0.020 * S,
        prongThickX: 0.018 * S,
        prongGapX: 0.015 * S
    });

    const matCoat = makeMat('mat_pry_coat', 'primary_surface', {
        color: pal.coat, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.54, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_pry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_pry_core', 'secondary_trim', {
        color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_pry_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCord = makeMat('mat_pry_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTritium = makeMat('mat_pry_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pry_coat) matByName.mat_pry_coat.color.set(p.coat);
        if (matByName.mat_pry_steel) matByName.mat_pry_steel.color.set(p.steel);
        if (matByName.mat_pry_cord) matByName.mat_pry_cord.color.set(p.cord);
        if (matByName.mat_pry_tritium) {
            matByName.mat_pry_tritium.color.set(g);
            setDayEmissive(matByName.mat_pry_tritium, g, 0.30);
            setNightEmissive(matByName.mat_pry_tritium, g, 1.45);
        }
    });

    // 1. Ergonomic Knurled Tactical Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matCore, gem: matTritium }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'pry_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Pommel Chisel Wedge & Glass-Breaker Tail (-Y)
    const pommelBaseY = gripRes.pommelBottomY + 0.010 * S;
    const pommelCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.82, 0.036 * S, L.collarDepthZ * 0.80, 0.008 * S, 2, 2.4));
    const pommelCollar = markNamedPart(makeMesh('pry_pommel_collar', pommelCollarGeo, matCore));
    pommelCollar.position.set(0, pommelBaseY - 0.012 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const chiselGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0.012 * S], [0.024 * S, 0.012 * S],
        [0.036 * S, -0.055 * S], [0.026 * S, -0.095 * S],
        [0.006 * S, -0.102 * S], [-0.018 * S, -0.048 * S]
    ], L.shaftThickX * 0.92, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    const pommelChisel = markNamedPart(makeMesh('pry_pommel_chisel', chiselGeo, matSteel));
    pommelChisel.position.set(0, pommelBaseY - 0.022 * S, 0);
    animGroup.add(pommelChisel);
    chiselGeo.dispose();

    // Pommel Lanyard Shackle + Skinned Paracord Lanyard
    const shackleGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
    const shackle = makeMesh('pry_lanyard_shackle', shackleGeo, matSteel);
    shackle.position.set(0, pommelBaseY - 0.022 * S, -0.028 * S);
    shackle.rotation.y = Math.PI * 0.5;
    animGroup.add(shackle);
    shackleGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBaseY - 0.032 * S, -0.032 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('pry_paracord_lanyard', [
        [0, 0, 0], [0.006 * S, -0.062 * S, -0.014 * S], [0.010 * S, -0.125 * S, -0.018 * S]
    ], [0.012 * S, 0.016 * S, 0.009 * S], matCord, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.45
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Heavy Bolted Upper Collar & Optional Tactical Knuckle Guard
    const collarY = gripRes.topY + 0.020 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX, L.collarH, L.collarDepthZ, 0.010 * S, 2, 2.5));
    const upperCollar = markNamedPart(makeMesh('pry_upper_collar', collarGeo, matCore));
    upperCollar.position.set(0, collarY, 0);
    animGroup.add(upperCollar);
    collarGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.010 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`collar_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sx * (L.collarThickX * 0.50), collarY, sz * (L.collarDepthZ * 0.28));
            animGroup.add(bolt);
        }
    }

    if (hasHandGuard) {
        const guardBotY = pommelBaseY - 0.012 * S;
        const guardSpanH = collarY - guardBotY;
        const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.018 * S, collarY + 0.014 * S],
            [0.088 * S, collarY + 0.024 * S],
            [0.104 * S, collarY - 0.012 * S],
            [0.100 * S, guardBotY + 0.020 * S],
            [0.082 * S, guardBotY - 0.010 * S],
            [0.018 * S, guardBotY - 0.008 * S],
            [0.018 * S, guardBotY + 0.016 * S],
            [0.070 * S, guardBotY + 0.022 * S],
            [0.074 * S, collarY - 0.018 * S],
            [0.018 * S, collarY - 0.012 * S]
        ], L.shaftThickX * 0.86, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const knuckleGuard = markNamedPart(makeMesh('pry_knuckle_guard', knuckleGeo, matCoat));
        animGroup.add(knuckleGuard);
        knuckleGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.068 * S, -0.010 * S], [0.082 * S, -0.010 * S],
            [0.064 * S, 0.024 * S], [-0.048 * S, 0.024 * S]
        ], L.collarThickX * 0.92, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
        const strikeWing = markNamedPart(makeMesh('pry_strike_wing', wingGeo, matCore));
        strikeWing.position.set(0, collarY + L.collarH * 0.45, 0);
        animGroup.add(strikeWing);
        wingGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const stud = makeMesh(`guard_stud_${i}`, boltGeo, matSteel);
            stud.rotation.x = Math.PI * 0.5;
            stud.position.set(0, guardBotY + guardSpanH * (0.24 + i * 0.26), 0.102 * S);
            animGroup.add(stud);
        }
    }

    // 3. Heavy Faceted I-Beam Tactical Pry Shaft (+Y)
    const shaftStartY = collarY + L.collarH * 0.35;
    const shaftMidY = shaftStartY + L.shaftLen * 0.5;
    const shaftTopY = shaftStartY + L.shaftLen;

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX, L.shaftLen, L.shaftDepthZ, 0.009 * S, 2, 2.55, 1.08), 0.14);
    const shaftMesh = markNamedPart(makeMesh('pry_main_shaft', shaftGeo, matCoat));
    shaftMesh.position.set(0, shaftMidY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Recessed Side Weight-Reduction Fullers (+X and -X)
    const fullerH = L.shaftLen * 0.56;
    const fullerY = shaftStartY + L.shaftLen * 0.48;
    const fullerW = 0.016 * S;
    const fullerD = L.shaftDepthZ * 0.64;
    for (const sx of [-1, 1]) {
        const face = sx > 0 ? '+x' : '-x';
        const fullerGeo = makeRecessedPanel(fullerW, fullerH, fullerD, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: face });
        const fuller = makeMesh(`pry_shaft_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.shaftThickX * 0.5 + 0.002 * S), fullerY, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    // Mid-Shaft Reinforced Breaching Clamp + Tactical Spec Stencil Decal
    const clampY = shaftStartY + L.shaftLen * 0.24;
    const clampH = 0.095 * S;
    const clampThickX = L.shaftThickX + 0.018 * S;
    const clampDepthZ = L.shaftDepthZ + 0.018 * S;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampThickX, clampH, clampDepthZ, 0.009 * S, 2, 2.5));
    const midClamp = markNamedPart(makeMesh('pry_mid_clamp', clampGeo, matCore));
    midClamp.position.set(0, clampY, 0);
    animGroup.add(midClamp);
    clampGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cBolt = makeMesh(`clamp_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
            cBolt.rotation.z = Math.PI * 0.5;
            cBolt.position.set(sx * (clampThickX * 0.50), clampY + sy * (clampH * 0.30), 0);
            animGroup.add(cBolt);
        }
    }

    const stencilMat = makeCanvasDecal('mat_pry_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 + 4, 42);
            ctx2d.lineTo(i * 48 - 20, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 50, w - 20, h - 62);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BRCH-04', w * 0.5, h * 0.54, w - 36);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('HIGH-TORQUE', w * 0.5, h * 0.78, w - 36);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('pry_stencil_l', midClamp, stencilMat, [clampDepthZ * 0.76, clampH * 0.78], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('pry_stencil_r', midClamp, stencilMat, [clampDepthZ * 0.76, clampH * 0.78], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Forged Gooseneck Breaching Head, Twin Split Claw (+Z) & Rear Breaching Spike (-Z)
    const headBaseY = shaftTopY - 0.018 * S;
    const sp = L.hookSpan;

    // Central Forged Head Junction Block
    const headHubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, -0.025 * S], [0.044 * S, -0.025 * S],
        [0.058 * S, 0.042 * S], [0.044 * S, 0.095 * S],
        [-0.038 * S, 0.088 * S], [-0.056 * S, 0.032 * S]
    ], L.shaftThickX * 1.24, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const headHub = markNamedPart(makeMesh('pry_head_hub', headHubGeo, matCoat));
    headHub.position.set(0, headBaseY, 0);
    animGroup.add(headHub);
    headHubGeo.dispose();

    // Twin Split Curved Pry Claw Prongs (+Y arching forward to +Z with central nail-puller V-gap)
    const prongPts = [
        [-0.018 * S, 0.055 * S],
        [0.028 * S, 0.052 * S],
        [sp * 0.45, 0.098 * S],
        [sp * 0.82, 0.106 * S],
        [sp * 1.05, 0.054 * S],
        [sp * 0.92, 0.028 * S],
        [sp * 0.62, 0.068 * S],
        [sp * 0.28, 0.062 * S],
        [0.010 * S, 0.032 * S],
        [-0.024 * S, 0.082 * S],
        [sp * 0.34, 0.144 * S],
        [sp * 0.78, 0.146 * S],
        [sp * 1.12, 0.082 * S],
        [sp * 1.05, 0.054 * S]
    ];
    // Clean simple convex-arched gooseneck claw silhouette for each split prong
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, 0.052 * S],
        [0.028 * S, 0.042 * S],
        [sp * 0.42, 0.072 * S],
        [sp * 0.76, 0.076 * S],
        [sp * 1.04, 0.028 * S],
        [sp * 1.14, 0.052 * S],
        [sp * 0.84, 0.132 * S],
        [sp * 0.40, 0.142 * S],
        [-0.012 * S, 0.108 * S]
    ], L.prongThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.18);
    void prongPts;
    for (const sx of [-1, 1]) {
        const prong = markNamedPart(makeMesh(`pry_claw_prong_${sx > 0 ? 'l' : 'r'}`, clawGeo, matSteel));
        prong.position.set(sx * L.prongGapX, headBaseY, 0);
        animGroup.add(prong);
    }
    clawGeo.dispose();

    // Central Fulcrum Web & Anti-Slip Ridged Heel Pad (top of gooseneck bend)
    const webGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0.054 * S], [sp * 0.42, 0.076 * S],
        [sp * 0.50, 0.126 * S], [sp * 0.18, 0.130 * S], [-0.016 * S, 0.098 * S]
    ], L.prongGapX * 1.55, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const fulcrumWeb = markNamedPart(makeMesh('pry_fulcrum_web', webGeo, matCore));
    fulcrumWeb.position.set(0, headBaseY, 0);
    animGroup.add(fulcrumWeb);
    webGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const tooth = makeMesh(`fulcrum_grip_rib_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 0.96, 0.010 * S, 0.016 * S, 0.003 * S, 2, 2.3)), matSteel);
        tooth.position.set(0, headBaseY + 0.134 * S + (i === 1 ? 0.006 * S : 0), sp * (0.20 + i * 0.16));
        animGroup.add(tooth);
    }

    // Rear Breaching Spike / Hammer Poll (-Z) for High-Contrast Back-3/4 & Silhouette Read
    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0.006 * S], [-0.036 * S, 0.078 * S],
        [-sp * 0.52, 0.072 * S], [-sp * 0.86, 0.042 * S],
        [-sp * 0.78, 0.012 * S], [-sp * 0.46, 0.010 * S]
    ], L.shaftThickX * 0.90, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.17);
    const rearSpike = markNamedPart(makeMesh('pry_rear_spike', spikeGeo, matSteel));
    rearSpike.position.set(0, headBaseY, 0);
    animGroup.add(rearSpike);
    spikeGeo.dispose();

    // Side Head Cheek Plates + Recessed Tritium Locator Core (core_pivot)
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.064 * S, 0.068 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`pry_head_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCore);
        cheek.position.set(sx * (L.shaftThickX * 0.62), headBaseY + 0.036 * S, 0);
        animGroup.add(cheek);
        const hBolt = makeMesh(`head_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
        hBolt.rotation.z = Math.PI * 0.5;
        hBolt.position.set(sx * (L.shaftThickX * 0.62 + 0.007 * S), headBaseY + 0.056 * S, -0.016 * S);
        animGroup.add(hBolt);
    }
    cheekGeo.dispose();
    boltGeo.dispose();

    // 5. Tritium Locator Vial Core (core_pivot · role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headBaseY + 0.036 * S, 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const vialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const vialMesh = makeMesh('pry_tritium_core', vialGeo, matTritium, false);
    vialMesh.scale.set(2.4, 0.85, 0.85);
    corePivot.add(vialMesh);
    vialGeo.dispose();

    // Sockets & Analytical Colliders
    const tipY = headBaseY + 0.062 * S;
    const tipZ = sp * 1.12;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftStartY + L.shaftLen * 0.24, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_pry_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}