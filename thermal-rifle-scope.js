// Asset: thermal_rifle_scope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (+Z forward)
// Chunky tactical thermal optic with QD Picatinny mount, OLED HUD, flip-up cap & LRF pod

export const meta = {
    id: 'thermal_rifle_scope',
    name: 'Thermal Rifle Scope',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_optic_attachment'],
    sceneTags: ['thermal', 'scope', 'optic', 'tactical', 'military', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'desert_fde', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasRangefinder: { type: 'boolean', group: 'structure', default: true },
        hasSunshade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Thermal Optic',
            values: { colorway: 'tactical_slate', accentColor: '', tubeLength: 1.0, hasRangefinder: true, hasSunshade: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact CQB Thermal',
            values: { colorway: 'tactical_slate', accentColor: '', tubeLength: 0.85, hasRangefinder: false, hasSunshade: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Long-Range Desert FLIR',
            values: { colorway: 'desert_fde', accentColor: '', tubeLength: 1.20, hasRangefinder: true, hasSunshade: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Active Night Thermal',
            values: { colorway: 'tactical_slate', accentColor: '#00E5FF', tubeLength: 1.05, hasRangefinder: true, hasSunshade: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Scout Scope',
            values: { colorway: 'arctic_recon', accentColor: '#76FF03', tubeLength: 0.95, hasRangefinder: false, hasSunshade: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'night_vision_goggles', 'laser_designator_module', 'suppressor_attachment'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, inferPropVfxRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'desert_fde', 'arctic_recon'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeLength = clamp(options.tubeLength, 0.85, 1.20, 1.0);
    const hasRangefinder = options.hasRangefinder !== undefined ? Boolean(options.hasRangefinder) : true;
    const hasSunshade = options.hasSunshade !== undefined ? Boolean(options.hasSunshade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeLength, hasRangefinder, hasSunshade, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_slate: { body: '#3D4550', trim: '#272C34', hardware: '#C8A24A', rubber: '#1F2329', accent: '#FF6A1A', lens: '#2B3F5C' },
        desert_fde: { body: '#B59B76', trim: '#4B4035', hardware: '#D4A24C', rubber: '#2B2622', accent: '#FF9E2C', lens: '#3A3252' },
        arctic_recon: { body: '#D6DFE8', trim: '#44505E', hardware: '#B8C4D0', rubber: '#262D36', accent: '#00E5FF', lens: '#24455E' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.accent);

    const railH = 0.026 * S;
    const riserH = 0.036 * S;
    const chassisW = 0.096 * S;
    const chassisH = 0.086 * S;
    const chassisLen = 0.165 * S * tubeLength;
    const tubeY = railH + riserH + chassisH * 0.5;
    const rObj = 0.046 * S;
    const rObjOuter = 0.055 * S;
    const objLen = 0.088 * S * tubeLength;
    const hoodLen = 0.056 * S;
    const eyeTubeLen = 0.064 * S;
    const eyeCupLen = 0.052 * S;
    const rEye = 0.033 * S;
    const rEyeCup = 0.041 * S;
    const chassisFrontZ = chassisLen * 0.5;
    const chassisRearZ = -chassisLen * 0.5;
    const objFrontZ = chassisFrontZ + objLen;
    const hoodFrontZ = objFrontZ + (hasSunshade ? hoodLen : 0);

    const L = strictLayout({
        S, tubeLength, railH, riserH,
        railW: 0.058 * S,
        railLen: Math.max(0.155 * S, chassisLen * 0.94),
        chassisW, chassisH, chassisLen, tubeY,
        rObj, rObjOuter, objLen, hoodLen,
        eyeTubeLen, eyeCupLen, rEye, rEyeCup,
        chassisFrontZ, chassisRearZ, objFrontZ, hoodFrontZ,
        rTurret: 0.022 * S,
        turretH: 0.028 * S,
        rBatt: 0.021 * S,
        battLen: 0.072 * S,
        lrfW: 0.054 * S,
        lrfH: 0.058 * S,
        lrfLen: 0.118 * S,
        lrfX: -(chassisW * 0.5 + 0.044 * S),
        rLrfLens: 0.014 * S
    });

    const matBody = makeMat('mat_scope_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.70, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_scope_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matHardware = makeMat('mat_scope_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_scope_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGermanium = makeMat('mat_germanium_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.44, hdrMetalness: 0.82,
        clearcoat: 1.0, clearcoatRoughness: 0.06
    });
    const matGlassCover = makeMat('mat_lrf_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_thermal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_decal_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0B1219';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 54px monospace';
        ctx.fillText('FLIR 4.5X', 28, 78, w - 56);
        ctx.fillStyle = '#DCEEFF';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('RNG 248m', 28, 138, w - 56);
        ctx.fillStyle = '#243444';
        ctx.fillRect(28, 166, w - 56, 26);
        const grad = ctx.createLinearGradient(28, 0, w - 28, 0);
        grad.addColorStop(0, '#1B2D78');
        grad.addColorStop(0.5, '#D63E5B');
        grad.addColorStop(1, '#FFD147');
        ctx.fillStyle = grad;
        ctx.fillRect(32, 170, w - 64, 18);
        ctx.fillStyle = '#76FF03';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('BAT 94%  WH-HOT', 28, 228, w - 56);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.12, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matOcularReticle = makeCanvasDecal('mat_decal_ocular', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        const bg = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        bg.addColorStop(0, '#2B1B46');
        bg.addColorStop(0.6, '#141B2D');
        bg.addColorStop(1, '#080C14');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        const hot = ctx.createRadialGradient(cx, cy, 4, cx, cy, r * 0.28);
        hot.addColorStop(0, '#FFF2A6');
        hot.addColorStop(0.55, '#FF6A1A');
        hot.addColorStop(1, 'rgba(255, 60, 20, 0)');
        ctx.fillStyle = hot;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.82, cy); ctx.lineTo(cx - r * 0.18, cy);
        ctx.moveTo(cx + r * 0.18, cy); ctx.lineTo(cx + r * 0.82, cy);
        ctx.moveTo(cx, cy - r * 0.82); ctx.lineTo(cx, cy - r * 0.18);
        ctx.moveTo(cx, cy + r * 0.18); ctx.lineTo(cx, cy + r * 0.82);
        ctx.stroke();
        for (const t of [-0.55, -0.36, 0.36, 0.55]) {
            ctx.beginPath();
            ctx.moveTo(cx + r * t, cy - 10); ctx.lineTo(cx + r * t, cy + 10);
            ctx.moveTo(cx - 10, cy + r * t); ctx.lineTo(cx + 10, cy + r * t);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('T-IR 12um', cx, cy + r * 0.86, w * 0.65);
    }, {
        size: 512, clipCircle: true, roughness: 0.10, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
        if (matByName.mat_scope_trim) matByName.mat_scope_trim.color.set(p.trim);
        if (matByName.mat_scope_hardware) matByName.mat_scope_hardware.color.set(p.hardware);
        if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
        if (matByName.mat_germanium_lens) matByName.mat_germanium_lens.color.set(p.lens);
        if (matByName.mat_thermal_glow) {
            matByName.mat_thermal_glow.color.set(g);
            setDayEmissive(matByName.mat_thermal_glow, g, 0.38);
            setNightEmissive(matByName.mat_thermal_glow, g, 1.55);
        }
    });

    // 1. Picatinny QD Rail Mount Base (y = 0)
    const railProfile = [
        [-L.railW * 0.50, 0],
        [L.railW * 0.50, 0],
        [L.railW * 0.50, L.railH * 0.42],
        [L.railW * 0.36, L.railH * 0.65],
        [L.railW * 0.42, L.railH],
        [-L.railW * 0.42, L.railH],
        [-L.railW * 0.36, L.railH * 0.65],
        [-L.railW * 0.50, L.railH * 0.42]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.railLen, 0.003 * S, {
        axis: 'z', cornerRadius: 0.0025 * S, bevelSegments: 2
    }));
    const railBase = markNamedPart(makeMesh('scope_picatinny_mount', railGeo, matTrim));
    animGroup.add(railBase);
    railGeo.dispose();

    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.72, L.riserH + 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.5));
    for (const [idx, sz] of [[-0.044 * S], [0.044 * S]].map((v, i) => [i + 1, v[0]])) {
        const stanchion = makeMesh(`scope_mount_stanchion_${idx}`, stanchionGeo, matTrim);
        stanchion.position.set(0, L.railH + L.riserH * 0.5, sz);
        animGroup.add(stanchion);
    }
    stanchionGeo.dispose();

    const qdLeverGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.040 * S, 0.004 * S, 2, 2.4);
    const qdNutGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0, 0.012 * S]], 8);
    for (const [idx, sz] of [1, 2].map((i) => [i, (i === 1 ? -0.044 : 0.044) * S])) {
        const lever = makeMesh(`scope_qd_lever_${idx}`, qdLeverGeo, matHardware);
        lever.position.set(L.railW * 0.50 + 0.005 * S, L.railH * 0.55, sz);
        animGroup.add(lever);
        const nut = makeMesh(`scope_qd_nut_${idx}`, qdNutGeo, matHardware);
        nut.rotation.z = Math.PI * 0.5;
        nut.position.set(-L.railW * 0.46, L.railH * 0.55, sz);
        animGroup.add(nut);
    }
    qdLeverGeo.dispose();
    qdNutGeo.dispose();

    // 2. Main Thermal Core Chassis & Side Recessed Cooling Bays
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisLen, 0.014 * S, 2, 2.55));
    const chassisMesh = markNamedPart(makeMesh('scope_main_chassis', chassisGeo, matBody));
    chassisMesh.position.set(0, L.tubeY, 0);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    for (const [side, sgn, face] of [['l', 1, '+x'], ['r', -1, '-x']]) {
        const bayGeo = makeRecessedPanel(0.016 * S, L.chassisH * 0.56, L.chassisLen * 0.62, 0.007 * S, 0.008 * S, 0.002 * S, { upAxis: face });
        const bay = makeMesh(`scope_side_bay_${side}`, bayGeo, matTrim);
        bay.position.set(sgn * (L.chassisW * 0.5 + 0.002 * S), L.tubeY, 0);
        animGroup.add(bay);
        bayGeo.dispose();
    }

    // 3. Top Control Deck, Tactile Buttons & OLED Telemetry Display
    const deckW = L.chassisW * 0.68;
    const deckD = L.chassisLen * 0.54;
    const deckH = 0.018 * S;
    const deckGeo = makeRecessedPanel(deckW, deckH, deckD, 0.006 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
    const deckMesh = markNamedPart(makeMesh('scope_oled_console', deckGeo, matTrim));
    deckMesh.position.set(0, L.tubeY + L.chassisH * 0.5 + deckH * 0.35, -0.012 * S);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    mountSurfaceDecal('scope_oled_screen', deckMesh, matOled, [deckW * 0.78, deckD * 0.52], {
        face: '+y', insideRecess: true, recessDepth: 0.004 * S, surfaceOffset: 0.0025 * S,
        offsetUV: [0, -deckD * 0.14]
    });

    const btnGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.3);
    for (const [bi, bx] of [-0.020 * S, 0, 0.020 * S].entries()) {
        const btn = makeMesh(`scope_ctrl_btn_${bi + 1}`, btnGeo, bi === 1 ? matGlow : matRubber);
        btn.position.set(bx, L.tubeY + L.chassisH * 0.5 + deckH * 0.78, -0.012 * S - deckD * 0.24);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // 4. Front Objective Bell, Focus Collar & Germanium Thermal Lens (+Z)
    const objProfile = [
        [0, 0],
        [L.rObj * 0.84, 0],
        [L.rObj * 0.88, L.objLen * 0.22],
        [L.rObjOuter, L.objLen * 0.44],
        [L.rObjOuter, L.objLen * 0.88],
        [L.rObj * 0.94, L.objLen],
        [L.rObj * 0.86, L.objLen],
        [L.rObj * 0.86, L.objLen * 0.84],
        [0, L.objLen * 0.84]
    ];
    const objGeo = bakeConvexEdgeHighlight(makeLatheProfile(objProfile, 22));
    const objMesh = markNamedPart(makeMesh('scope_objective_bell', objGeo, matBody));
    objMesh.rotation.x = Math.PI * 0.5;
    objMesh.position.set(0, L.tubeY, L.chassisFrontZ - 0.010 * S);
    animGroup.add(objMesh);
    objGeo.dispose();

    const focusRingGeo = makeLatheProfile([
        [L.rObj * 0.86, 0],
        [L.rObjOuter * 1.07, 0.004 * S],
        [L.rObjOuter * 1.07, 0.026 * S],
        [L.rObj * 0.86, 0.030 * S]
    ], 20);
    const focusRing = markNamedPart(makeMesh('scope_focus_collar', focusRingGeo, matRubber));
    focusRing.rotation.x = Math.PI * 0.5;
    focusRing.position.set(0, L.tubeY, L.chassisFrontZ + L.objLen * 0.42);
    animGroup.add(focusRing);
    focusRingGeo.dispose();

    const knurlGeo = makeRoundedBox(0.005 * S, 0.007 * S, 0.022 * S, 0.0018 * S, 1, 2.2);
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rib = makeMesh(`scope_focus_rib_${i + 1}`, knurlGeo, matTrim);
        rib.position.set(Math.cos(a) * (L.rObjOuter * 1.06), L.tubeY + Math.sin(a) * (L.rObjOuter * 1.06), L.chassisFrontZ + L.objLen * 0.42 + 0.015 * S);
        rib.rotation.z = a;
        animGroup.add(rib);
    }
    knurlGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0],
        [L.rObj * 0.84, 0],
        [L.rObj * 0.84, 0.008 * S],
        [L.rObj * 0.54, 0.017 * S],
        [0, 0.020 * S]
    ], 22);
    const lensMesh = markNamedPart(makeMesh('scope_germanium_lens', lensGeo, matGermanium));
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, L.tubeY, L.objFrontZ - 0.020 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const bezelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rObj * 0.82, 0],
        [L.rObjOuter * 1.02, 0],
        [L.rObjOuter * 1.02, 0.010 * S],
        [L.rObj * 0.82, 0.010 * S]
    ], 22));
    const bezelRing = makeMesh('scope_lens_bezel', bezelRingGeo, matHardware);
    bezelRing.rotation.x = Math.PI * 0.5;
    bezelRing.position.set(0, L.tubeY, L.objFrontZ - 0.012 * S);
    animGroup.add(bezelRing);
    bezelRingGeo.dispose();

    // 5. Conditional Sunshade Hood & Articulated Flip-Up Lens Cap
    if (hasSunshade) {
        const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rObj * 0.90, 0],
            [L.rObjOuter * 1.01, 0],
            [L.rObjOuter * 1.03, L.hoodLen],
            [L.rObj * 0.92, L.hoodLen],
            [L.rObj * 0.92, 0.006 * S],
            [L.rObj * 0.90, 0]
        ], 22));
        const hoodMesh = markNamedPart(makeMesh('scope_sunshade_hood', hoodGeo, matTrim));
        hoodMesh.rotation.x = Math.PI * 0.5;
        hoodMesh.position.set(0, L.tubeY, L.objFrontZ - 0.006 * S);
        animGroup.add(hoodMesh);
        hoodGeo.dispose();

        const hingeKnuckleGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.3);
        const hingeKnuckle = makeMesh('scope_cap_hinge_base', hingeKnuckleGeo, matHardware);
        hingeKnuckle.position.set(0, L.tubeY + L.rObjOuter * 1.04, L.hoodFrontZ - 0.014 * S);
        animGroup.add(hingeKnuckle);
        hingeKnuckleGeo.dispose();

        const capPivot = mountPivotAtLocal('lens_cap_pivot', animGroup, [0, L.tubeY + L.rObjOuter * 1.06, L.hoodFrontZ - 0.008 * S], {
            role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-125, 0] }, defaultOpenRatio: 0.85
        });
        const capOffset = makeOffsetGroup(capPivot, 'lens_cap_offset', { rot: [-1.85, 0, 0] });
        const capDiscGeo = makeLatheProfile([
            [0, 0],
            [L.rObjOuter * 1.04, 0],
            [L.rObjOuter * 1.04, 0.012 * S],
            [L.rObjOuter * 0.92, 0.016 * S],
            [0, 0.016 * S]
        ], 20);
        const capMesh = markNamedPart(makeMesh('scope_flip_lens_cap', capDiscGeo, matRubber));
        capMesh.rotation.x = Math.PI * 0.5;
        capMesh.position.set(0, -L.rObjOuter * 1.06, 0);
        capOffset.add(capMesh);
        capDiscGeo.dispose();
    }

    // 6. Rear Ocular Tube, Accordion Rubber Eyecup & Reticle (-Z)
    const eyeTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rEye * 1.08, 0],
        [L.rEye * 1.08, L.eyeTubeLen * 0.45],
        [L.rEye * 0.95, L.eyeTubeLen * 0.65],
        [L.rEye * 1.02, L.eyeTubeLen],
        [0, L.eyeTubeLen]
    ], 20));
    const eyeTube = markNamedPart(makeMesh('scope_ocular_tube', eyeTubeGeo, matTrim));
    eyeTube.rotation.x = -Math.PI * 0.5;
    eyeTube.position.set(0, L.tubeY, L.chassisRearZ + 0.010 * S);
    animGroup.add(eyeTube);
    eyeTubeGeo.dispose();

    const eyeCupGeo = makeLatheProfile([
        [0, 0],
        [L.rEye * 1.04, 0],
        [L.rEyeCup * 0.96, L.eyeCupLen * 0.22],
        [L.rEye * 0.92, L.eyeCupLen * 0.42],
        [L.rEyeCup * 1.02, L.eyeCupLen * 0.64],
        [L.rEye * 0.96, L.eyeCupLen * 0.80],
        [L.rEyeCup * 1.08, L.eyeCupLen],
        [L.rEye * 0.82, L.eyeCupLen],
        [L.rEye * 0.78, L.eyeCupLen * 0.25],
        [0, L.eyeCupLen * 0.25]
    ], 20);
    const eyeCup = markNamedPart(makeMesh('scope_rubber_eyecup', eyeCupGeo, matRubber));
    eyeCup.rotation.x = -Math.PI * 0.5;
    eyeCup.position.set(0, L.tubeY, L.chassisRearZ - L.eyeTubeLen + 0.016 * S);
    animGroup.add(eyeCup);
    eyeCupGeo.dispose();

    const ocularCapGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.76, 0], [L.rEye * 0.76, 0.008 * S], [0, 0.008 * S]
    ], 18);
    const ocularLens = makeMesh('scope_ocular_lens', ocularCapGeo, matGermanium);
    ocularLens.rotation.x = -Math.PI * 0.5;
    ocularLens.position.set(0, L.tubeY, L.chassisRearZ - L.eyeTubeLen - 0.004 * S);
    animGroup.add(ocularLens);
    ocularCapGeo.dispose();

    mountSurfaceDecal('scope_ocular_reticle', ocularLens, matOcularReticle, [L.rEye * 1.36, L.rEye * 1.36], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    // 7. Top Elevation Turret & Left-Side (+X) Waterproof Battery Pod
    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTurret * 1.15, 0],
        [L.rTurret * 1.15, L.turretH * 0.26],
        [L.rTurret, L.turretH * 0.34],
        [L.rTurret, L.turretH * 0.88],
        [L.rTurret * 0.86, L.turretH],
        [0, L.turretH]
    ], 16));
    const elevTurret = markNamedPart(makeMesh('scope_elevation_turret', turretGeo, matTrim));
    elevTurret.position.set(0, L.tubeY + L.chassisH * 0.5 - 0.004 * S, L.chassisFrontZ - 0.028 * S);
    animGroup.add(elevTurret);
    turretGeo.dispose();

    const turretRingGeo = makeLatheProfile([
        [L.rTurret * 0.96, 0], [L.rTurret * 1.12, 0], [L.rTurret * 1.12, 0.005 * S], [L.rTurret * 0.96, 0.005 * S]
    ], 16);
    const turretRing = makeMesh('scope_turret_ring', turretRingGeo, matHardware);
    turretRing.position.set(0, L.tubeY + L.chassisH * 0.5 + L.turretH * 0.32, L.chassisFrontZ - 0.028 * S);
    animGroup.add(turretRing);
    turretRingGeo.dispose();

    const battGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBatt, 0],
        [L.rBatt, L.battLen * 0.72],
        [L.rBatt * 1.14, L.battLen * 0.76],
        [L.rBatt * 1.14, L.battLen * 0.94],
        [L.rBatt * 0.92, L.battLen],
        [0, L.battLen]
    ], 16));
    const battPod = markNamedPart(makeMesh('scope_battery_pod', battGeo, matTrim));
    battPod.rotation.z = -Math.PI * 0.5;
    battPod.position.set(L.chassisW * 0.5 - 0.010 * S, L.tubeY + 0.006 * S, -0.020 * S);
    animGroup.add(battPod);
    battGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const statusLed = makeMesh('scope_power_led', ledGeo, matGlow, false);
    statusLed.position.set(L.chassisW * 0.5 + 0.010 * S, L.tubeY + 0.026 * S, 0.032 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    // 8. Conditional Asymmetric Right-Side (-X) Laser Rangefinder Module
    if (hasRangefinder) {
        const lrfBridge = makeStrutBetween(
            'scope_lrf_bridge',
            [-L.chassisW * 0.42, L.tubeY, 0.008 * S],
            [L.lrfX + L.lrfW * 0.35, L.tubeY + 0.004 * S, 0.012 * S],
            0.014 * S, matHardware, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
        );
        markNamedPart(lrfBridge);

        const lrfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lrfW, L.lrfH, L.lrfLen, 0.009 * S, 2, 2.5));
        const lrfMesh = markNamedPart(makeMesh('scope_lrf_module', lrfGeo, matBody));
        lrfMesh.position.set(L.lrfX, L.tubeY + 0.004 * S, 0.018 * S);
        animGroup.add(lrfMesh);
        lrfGeo.dispose();

        const lrfPortGeo = makeLatheProfile([
            [0, 0], [L.rLrfLens, 0], [L.rLrfLens, 0.012 * S], [L.rLrfLens * 0.80, 0.014 * S], [0, 0.014 * S]
        ], 14);
        const lrfGlassGeo = makeLatheProfile([
            [0, 0], [L.rLrfLens * 0.78, 0], [L.rLrfLens * 0.78, 0.004 * S], [0, 0.004 * S]
        ], 14);
        for (const [pi, py] of [L.tubeY + 0.016 * S, L.tubeY - 0.010 * S].entries()) {
            const port = makeMesh(`scope_lrf_port_${pi + 1}`, lrfPortGeo, matTrim);
            port.rotation.x = Math.PI * 0.5;
            port.position.set(L.lrfX, py, 0.018 * S + L.lrfLen * 0.5 - 0.004 * S);
            animGroup.add(port);
            const glass = makeMesh(`scope_lrf_lens_${pi + 1}`, lrfGlassGeo, pi === 0 ? matGlassCover : matGermanium, false);
            glass.rotation.x = Math.PI * 0.5;
            glass.position.set(L.lrfX, py, 0.018 * S + L.lrfLen * 0.5 + 0.008 * S);
            animGroup.add(glass);
        }
        lrfPortGeo.dispose();
        lrfGlassGeo.dispose();

        const lrfLedGeo = makeRoundedBox(0.014 * S, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
        const lrfLed = makeMesh('scope_lrf_status_bar', lrfLedGeo, matGlow, false);
        lrfLed.position.set(L.lrfX, L.tubeY + 0.004 * S + L.lrfH * 0.5 + 0.0015 * S, 0.036 * S);
        animGroup.add(lrfLed);
        lrfLedGeo.dispose();

        const cablePts = [
            [L.lrfX + 0.008 * S, L.tubeY - 0.004 * S, 0.018 * S - L.lrfLen * 0.48],
            [L.lrfX + 0.018 * S, L.tubeY - 0.014 * S, L.chassisRearZ - 0.012 * S],
            [-L.chassisW * 0.44, L.tubeY - 0.006 * S, L.chassisRearZ + 0.006 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, 0.005 * S, 10, 8, { profile: 'round' });
        animGroup.add(makeMesh('scope_lrf_data_cable', cableGeo, matRubber));
        cableGeo.dispose();
    }

    // 9. Hardware Rivets / Torx Fasteners (Chassis Corners)
    const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [si, sx, sy, sz] of [
        [1, L.chassisW * 0.48, L.tubeY + L.chassisH * 0.34, L.chassisFrontZ - 0.018 * S],
        [2, -L.chassisW * 0.48, L.tubeY + L.chassisH * 0.34, L.chassisFrontZ - 0.018 * S],
        [3, L.chassisW * 0.48, L.tubeY - L.chassisH * 0.34, L.chassisRearZ + 0.018 * S],
        [4, -L.chassisW * 0.48, L.tubeY - L.chassisH * 0.34, L.chassisRearZ + 0.018 * S]
    ]) {
        const screw = makeMesh(`scope_chassis_fastener_${si}`, screwGeo, matHardware);
        screw.position.set(sx, sy, sz);
        animGroup.add(screw);
    }
    screwGeo.dispose();

    // 10. Mandatory Socket & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.tubeY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_thermal_scope_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}