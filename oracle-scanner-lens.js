// Asset: oracle_scanner_lens | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Standalone weighted forensic-arcane optical scanner lens with rotating iris aperture,
// faceted oracle core prism, side telemetry pod, and articulated swing-out auxiliary loupe.

export const meta = {
    id: 'oracle_scanner_lens',
    name: 'Oracle Scanner Lens',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'forensic_scanner', 'arcane_optic'],
    sceneTags: ['oracle', 'scanner', 'lens', 'magnifier', 'detective', 'mystery', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_oracle', options: ['brass_oracle', 'obsidian_forensic', 'ivory_archive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.22, step: 0.05 },
        hasAuxLoupe: { type: 'boolean', group: 'structure', default: true },
        hasSensorCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oracle Scanner Lens',
            values: { colorway: 'brass_oracle', accentColor: '', lensSize: 1.0, hasAuxLoupe: true, hasSensorCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Field Loupe',
            values: { colorway: 'obsidian_forensic', accentColor: '', lensSize: 0.85, hasAuxLoupe: false, hasSensorCrown: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Archivist Grand Lens',
            values: { colorway: 'ivory_archive', accentColor: '', lensSize: 1.20, hasAuxLoupe: true, hasSensorCrown: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Nocturne Divination Mode',
            values: { colorway: 'obsidian_forensic', accentColor: '#00E5FF', lensSize: 1.05, hasAuxLoupe: true, hasSensorCrown: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Forensic Side-Loupe Edition',
            values: { colorway: 'brass_oracle', accentColor: '#FF9E2C', lensSize: 0.95, hasAuxLoupe: true, hasSensorCrown: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['forensic_evidence_tray', 'brass_cipher_compass', 'arcane_fingerprint_lamp', 'detective_case_ledger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeRecessedPanel, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, inferPropVfxRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_oracle', 'obsidian_forensic', 'ivory_archive'], 'brass_oracle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensSize = clamp(options.lensSize, 0.85, 1.22, 1.0);
    const hasAuxLoupe = options.hasAuxLoupe !== undefined ? Boolean(options.hasAuxLoupe) : true;
    const hasSensorCrown = options.hasSensorCrown !== undefined ? Boolean(options.hasSensorCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, lensSize, hasAuxLoupe, hasSensorCrown, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'epic'
    });

    const PALETTES = {
        brass_oracle: {
            housing: '#2F3846',
            grip: '#5A3A22',
            metalPrimary: '#D4A24C',
            metalSecondary: '#8B98A8',
            rubber: '#252A33',
            core: '#00E5FF',
            glass: '#B8ECFF'
        },
        obsidian_forensic: {
            housing: '#242933',
            grip: '#343B46',
            metalPrimary: '#9AA8B8',
            metalSecondary: '#D4A24C',
            rubber: '#1C2027',
            core: '#36F1CD',
            glass: '#C4F4FF'
        },
        ivory_archive: {
            housing: '#E9DFCE',
            grip: '#6E4726',
            metalPrimary: '#CFA049',
            metalSecondary: '#6F7A88',
            rubber: '#3C3732',
            core: '#FF9E2C',
            glass: '#D6F3FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_oracle;
    const coreHex = resolveHex(accentColor, pal.core);

    const rBezelInner = 0.092 * lensSize * S;
    const rBezelOuter = 0.126 * lensSize * S;
    const baseH = 0.056 * S;
    const gripH = 0.135 * S;
    const yokeH = 0.048 * S;
    const lensCenterY = baseH + gripH + yokeH + rBezelOuter - 0.014 * S;
    const coreCenterY = lensCenterY + rBezelOuter + 0.036 * S;

    const L = strictLayout({
        S,
        lensSize,
        hasAuxLoupe,
        hasSensorCrown,
        rBase: 0.088 * S,
        baseH,
        rGrip: 0.030 * S,
        gripH,
        gripMidY: baseH + gripH * 0.5,
        yokeBaseY: baseH + gripH - 0.008 * S,
        yokeH,
        rBezelInner,
        rBezelOuter,
        bezelDepth: 0.054 * S,
        lensCenterY,
        coreCenterY,
        rCore: 0.024 * S,
        podW: 0.064 * S,
        podH: 0.082 * S,
        podD: 0.048 * S,
        rLoupe: 0.046 * lensSize * S,
        totalH: coreCenterY + 0.055 * S
    });

    const matHousing = makeMat('mat_scanner_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.44,
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGrip = makeMat('mat_scanner_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'knurled_grip',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_scanner_brass', 'metal_hardware', {
        color: pal.metalPrimary,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_scanner_steel', 'metal_hardware', {
        color: pal.metalSecondary,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_scanner_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_scanner_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.18,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.48 : 0.38,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('decal_oracle_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#18202B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.52 : r * 0.68;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.50, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.24,
        metalness: 0.15,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.72,
        nightUseAccent: true
    });

    const matRearPlateDecal = makeCanvasDecal('decal_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8D5A8';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ORC-09', w * 0.5, h * 0.34, w * 0.78);
        ctx.fillStyle = coreHex;
        ctx.fillRect(w * 0.18, h * 0.48, w * 0.64, 14);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('7.83 HZ', w * 0.5, h * 0.78, w * 0.78);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.32,
        metalness: 0.20,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_oracle;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_scanner_housing) matByName.mat_scanner_housing.color.set(p.housing);
        if (matByName.mat_scanner_grip) matByName.mat_scanner_grip.color.set(p.grip);
        if (matByName.mat_scanner_brass) matByName.mat_scanner_brass.color.set(p.metalPrimary);
        if (matByName.mat_scanner_steel) matByName.mat_scanner_steel.color.set(p.metalSecondary);
        if (matByName.mat_scanner_rubber) matByName.mat_scanner_rubber.color.set(p.rubber);
        if (matByName.mat_scanner_glass) matByName.mat_scanner_glass.color.set(p.glass);
        if (matByName.mat_scanner_core) {
            matByName.mat_scanner_core.color.set(glow);
            setDayEmissive(matByName.mat_scanner_core, glow, 0.38);
            setNightEmissive(matByName.mat_scanner_core, glow, 1.48);
        }
        if (matByName.decal_oracle_dial) {
            setDayEmissive(matByName.decal_oracle_dial, glow, 0.16);
            setNightEmissive(matByName.decal_oracle_dial, glow, 0.72);
        }
        if (matByName.decal_rear_plate) {
            setDayEmissive(matByName.decal_rear_plate, glow, 0.12);
            setNightEmissive(matByName.decal_rear_plate, glow, 0.55);
        }
    });

    // 1. Weighted Pedestal Base & Non-Slip Foot Pad
    const padGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, 0.010 * S], [0, 0.010 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('scanner_base_pad', padGeo, matRubber)));
    padGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rBase, 0.008 * S],
        [L.rBase * 0.98, 0.024 * S],
        [L.rBase * 0.80, 0.036 * S],
        [L.rBase * 0.62, L.baseH],
        [0, L.baseH]
    ], 18));
    const baseMesh = markNamedPart(makeMesh('scanner_stand_base', baseGeo, matHousing));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const baseRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.78, 0.020 * S],
        [L.rBase * 1.03, 0.020 * S],
        [L.rBase * 1.01, 0.034 * S],
        [L.rBase * 0.76, 0.038 * S],
        [L.rBase * 0.78, 0.020 * S]
    ], 18));
    animGroup.add(makeMesh('scanner_base_brass_rim', baseRimGeo, matBrass));
    baseRimGeo.dispose();

    // 2. Sculpted Ergonomic Grip Shaft, Collars & Front Trigger Switch
    const gripGeo = makeLatheProfile([
        [0, L.baseH - 0.006 * S],
        [L.rGrip * 1.18, L.baseH - 0.006 * S],
        [L.rGrip * 1.06, L.baseH + L.gripH * 0.25],
        [L.rGrip * 0.94, L.baseH + L.gripH * 0.55],
        [L.rGrip * 1.08, L.baseH + L.gripH * 0.88],
        [L.rGrip * 1.16, L.baseH + L.gripH + 0.008 * S],
        [0, L.baseH + L.gripH + 0.008 * S]
    ], 16);
    const gripMesh = markNamedPart(makeMesh('scanner_grip_shaft', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    for (const [ci, cy, cr] of [
        [1, L.baseH + 0.004 * S, L.rGrip * 1.32],
        [2, L.baseH + L.gripH * 0.72, L.rGrip * 1.18],
        [3, L.baseH + L.gripH - 0.002 * S, L.rGrip * 1.38]
    ]) {
        const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGrip * 0.85, cy - 0.008 * S],
            [cr, cy - 0.008 * S],
            [cr * 1.04, cy],
            [cr, cy + 0.008 * S],
            [L.rGrip * 0.85, cy + 0.008 * S],
            [L.rGrip * 0.85, cy - 0.008 * S]
        ], 16));
        animGroup.add(makeMesh(`scanner_grip_collar_${ci}`, colGeo, matBrass));
        colGeo.dispose();
    }

    const triggerHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.022 * S, 0.005 * S, 2, 2.3));
    const triggerHousing = makeMesh('scanner_trigger_housing', triggerHousingGeo, matSteel);
    triggerHousing.position.set(0, L.baseH + L.gripH * 0.52, L.rGrip + 0.004 * S);
    animGroup.add(triggerHousing);
    triggerHousingGeo.dispose();

    const triggerBtnGeo = makeRoundedBox(0.015 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.3);
    const triggerBtn = makeMesh('scanner_trigger_button', triggerBtnGeo, matCore, false);
    triggerBtn.position.set(0, L.baseH + L.gripH * 0.52, L.rGrip + 0.015 * S);
    animGroup.add(triggerBtn);
    triggerBtnGeo.dispose();

    // Rear grip charge bay (back-3/4 detail)
    const rearBayGeo = makeRecessedPanel(0.030 * S, 0.060 * S, 0.018 * S, 0.005 * S, 0.007 * S, 0.002 * S, { upAxis: '-z' });
    const rearBay = makeMesh('scanner_rear_charge_bay', rearBayGeo, matHousing);
    rearBay.position.set(0, L.baseH + L.gripH * 0.45, -L.rGrip - 0.002 * S);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const barGeo = makeRoundedBox(0.014 * S, 0.006 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
    for (let bi = 0; bi < 3; bi++) {
        const bar = makeMesh(`scanner_charge_bar_${bi + 1}`, barGeo, matCore, false);
        bar.position.set(0, L.baseH + L.gripH * 0.34 + bi * 0.012 * S, -L.rGrip - 0.007 * S);
        animGroup.add(bar);
    }
    barGeo.dispose();

    // 3. Forked Gimbal Yoke Neck connecting Grip to Optical Bezel
    const yokeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.056 * S, 0.010 * S, 2, 2.3));
    const yokeHub = markNamedPart(makeMesh('scanner_yoke_hub', yokeHubGeo, matHousing));
    yokeHub.position.set(0, L.yokeBaseY + 0.020 * S, 0);
    animGroup.add(yokeHub);
    yokeHubGeo.dispose();

    for (const [si, sx] of [-1, 1].entries()) {
        const tag = sx < 0 ? 'l' : 'r';
        const armPts = [
            [sx * 0.026 * S, L.yokeBaseY + 0.020 * S, 0],
            [sx * (L.rBezelOuter * 0.56), L.yokeBaseY + 0.044 * S, 0],
            [sx * (L.rBezelOuter * 0.62), L.lensCenterY - L.rBezelOuter * 0.68, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.011 * S], 10, 8, { profile: 'rect', aspect: 1.35 });
        animGroup.add(makeMesh(`scanner_yoke_arm_${tag}_${si + 1}`, armGeo, matBrass));
        armGeo.dispose();
    }

    // 4. Hero Circular Optical Bezel Housing (axis along Z via rotation.x = +PI/2)
    const halfD = L.bezelDepth * 0.5;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBezelInner, -halfD],
        [L.rBezelOuter * 0.96, -halfD],
        [L.rBezelOuter, -halfD * 0.70],
        [L.rBezelOuter, halfD * 0.70],
        [L.rBezelOuter * 0.96, halfD],
        [L.rBezelInner, halfD],
        [L.rBezelInner, -halfD]
    ], 28));
    const bezelMesh = markNamedPart(makeMesh('scanner_main_bezel', bezelGeo, matHousing));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.lensCenterY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // Front brass focusing crown ring & rear rubberized eyecup rim
    const frontRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBezelInner * 0.98, halfD - 0.004 * S],
        [L.rBezelOuter * 1.05, halfD - 0.004 * S],
        [L.rBezelOuter * 1.07, halfD + 0.008 * S],
        [L.rBezelInner * 1.04, halfD + 0.010 * S],
        [L.rBezelInner * 0.98, halfD - 0.004 * S]
    ], 28));
    const frontRing = makeMesh('scanner_front_focus_ring', frontRingGeo, matBrass);
    frontRing.rotation.x = Math.PI * 0.5;
    frontRing.position.set(0, L.lensCenterY, 0);
    animGroup.add(frontRing);
    frontRingGeo.dispose();

    const rearEyecupGeo = makeLatheProfile([
        [L.rBezelInner * 0.98, -halfD + 0.004 * S],
        [L.rBezelOuter * 1.02, -halfD + 0.004 * S],
        [L.rBezelOuter * 0.98, -halfD - 0.014 * S],
        [L.rBezelInner * 1.02, -halfD - 0.012 * S],
        [L.rBezelInner * 0.98, -halfD + 0.004 * S]
    ], 24);
    const rearEyecup = makeMesh('scanner_rear_eyecup', rearEyecupGeo, matRubber);
    rearEyecup.rotation.x = Math.PI * 0.5;
    rearEyecup.position.set(0, L.lensCenterY, 0);
    animGroup.add(rearEyecup);
    rearEyecupGeo.dispose();

    // 8 chunky knurled focus lugs around the bezel perimeter
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, L.bezelDepth * 0.72, 0.004 * S, 1, 2.3));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const lug = makeMesh(`scanner_bezel_lug_${i + 1}`, lugGeo, matBrass);
        lug.position.set(Math.cos(ang) * (L.rBezelOuter + 0.004 * S), L.lensCenterY + Math.sin(ang) * (L.rBezelOuter + 0.004 * S), 0);
        lug.rotation.z = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Bi-convex optical glass lens (watertight lathe rotated onto Z axis)
    const lensGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rBezelInner * 0.55, -0.011 * S],
        [L.rBezelInner * 1.02, -0.004 * S],
        [L.rBezelInner * 1.02, 0.004 * S],
        [L.rBezelInner * 0.55, 0.011 * S],
        [0, 0.014 * S]
    ], 24);
    const lensMesh = markNamedPart(makeMesh('scanner_optical_lens', lensGeo, matGlass, false));
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, L.lensCenterY, 0);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // 5. Articulated Rotating Iris Aperture Ring (lens_ring_pivot)
    const lensRingPivot = mountPivotAtLocal('lens_ring_pivot', animGroup, [0, L.lensCenterY, 0], {
        role: 'aperture_ring',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    markNamedPart(lensRingPivot);

    const irisTrackGeo = makeLatheProfile([
        [L.rBezelInner * 0.80, -0.009 * S],
        [L.rBezelInner * 0.99, -0.009 * S],
        [L.rBezelInner * 0.99, 0.009 * S],
        [L.rBezelInner * 0.80, 0.009 * S],
        [L.rBezelInner * 0.80, -0.009 * S]
    ], 24);
    const irisTrack = makeMesh('scanner_iris_track', irisTrackGeo, matSteel);
    irisTrack.rotation.x = Math.PI * 0.5;
    lensRingPivot.add(irisTrack);
    irisTrackGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * L.lensSize * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.2));
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const vane = makeMesh(`scanner_iris_vane_${i + 1}`, vaneGeo, matBrass);
        const rVane = L.rBezelInner * 0.82;
        vane.position.set(Math.cos(a) * rVane, Math.sin(a) * rVane, 0.006 * S);
        vane.rotation.z = a + 0.55;
        lensRingPivot.add(vane);
    }
    vaneGeo.dispose();

    const reticlePipGeo = makeRoundedBox(0.006 * S, 0.016 * L.lensSize * S, 0.005 * S, 0.0015 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const pip = makeMesh(`scanner_reticle_pip_${i + 1}`, reticlePipGeo, matCore, false);
        const rPip = L.rBezelInner * 0.74;
        pip.position.set(Math.cos(a) * rPip, Math.sin(a) * rPip, 0.009 * S);
        pip.rotation.z = a + Math.PI * 0.5;
        lensRingPivot.add(pip);
    }
    reticlePipGeo.dispose();

    // 6. Top Oracle Prism Cradle & Rotating Energy Core (core_pivot)
    const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S],
        [0.038 * S, -0.010 * S],
        [0.032 * S, 0.016 * S],
        [0.018 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 14));
    const crownBase = markNamedPart(makeMesh('scanner_crown_mount', crownBaseGeo, matBrass));
    crownBase.position.set(0, L.lensCenterY + L.rBezelOuter - 0.008 * S, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.003, bobHz: 1.1 }
    });
    markNamedPart(corePivot);

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    crystalGeo.scale(0.86, 1.38, 0.86);
    const coreCrystal = markNamedPart(makeMesh('scanner_oracle_crystal', crystalGeo, matCore, false));
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const coreSpindle = makeStrutBetween('scanner_core_spindle', [0, -L.rCore * 1.35, 0], [0, -0.028 * S, 0], 0.005 * S, matSteel, { parent: corePivot, embed: 0.004 * S });
    void coreSpindle;

    // 4 radial brass claw prongs cradling the oracle crystal
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const c = Math.cos(a), s = Math.sin(a);
        const clawPts = [
            [c * 0.026 * S, L.lensCenterY + L.rBezelOuter + 0.006 * S, s * 0.026 * S],
            [c * 0.032 * S, L.coreCenterY - 0.004 * S, s * 0.032 * S],
            [c * 0.020 * S, L.coreCenterY + 0.018 * S, s * 0.020 * S]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.0055 * S, 0.0045 * S, 0.003 * S], 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`scanner_crown_claw_${i + 1}`, clawGeo, matBrass));
        clawGeo.dispose();
    }

    // 7. Asymmetric Right-Side (+X) Telemetry & Rangefinder Pod + 256px Decals
    const podX = L.rBezelOuter + L.podW * 0.36;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.009 * S, 2, 2.3));
    const podMesh = markNamedPart(makeMesh('scanner_side_pod', podGeo, matHousing));
    podMesh.position.set(podX, L.lensCenterY, 0);
    animGroup.add(podMesh);
    podGeo.dispose();

    const podClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.podH * 0.62, L.podD * 0.78, 0.004 * S, 1, 2.2));
    const podClamp = makeMesh('scanner_pod_clamp', podClampGeo, matBrass);
    podClamp.position.set(L.rBezelOuter - 0.004 * S, L.lensCenterY, 0);
    animGroup.add(podClamp);
    podClampGeo.dispose();

    const emitterNozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.014 * S, 0.024 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]
    ], 12));
    const emitterNozzle = makeMesh('scanner_pod_emitter', emitterNozzleGeo, matSteel);
    emitterNozzle.position.set(podX + L.podW * 0.10, L.lensCenterY + L.podH * 0.5 - 0.006 * S, 0);
    animGroup.add(emitterNozzle);
    emitterNozzleGeo.dispose();

    const dialSize = Math.min(L.podW, L.podH) * 0.74;
    mountSurfaceDecal('scanner_dial_decal', podMesh, matDialDecal, [dialSize, dialSize], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('scanner_rear_plate_decal', podMesh, matRearPlateDecal, [L.podW * 0.74, L.podH * 0.66], {
        face: '-z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 8. Structure Knob A: Articulated Swing-Out Auxiliary Loupe (-X Flank)
    if (L.hasAuxLoupe) {
        const hingeX = -L.rBezelOuter - 0.008 * S;
        const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022 * S], [0.014 * S, -0.022 * S], [0.016 * S, 0], [0.014 * S, 0.022 * S], [0, 0.022 * S]
        ], 12));
        const knuckle = makeMesh('scanner_loupe_knuckle', knuckleGeo, matBrass);
        knuckle.rotation.x = Math.PI * 0.5;
        knuckle.position.set(hingeX, L.lensCenterY, 0);
        animGroup.add(knuckle);
        knuckleGeo.dispose();

        const loupePivot = mountPivotAtLocal('loupe_pivot', animGroup, [hingeX, L.lensCenterY, 0], {
            role: 'aux_loupe_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-110, 0] }
        });
        markNamedPart(loupePivot);

        const loupeOffset = makeOffsetGroup(loupePivot, 'loupe_offset', { rot: [0, 0, -0.28] });
        const armLen = L.rLoupe * 1.15;
        makeStrutBetween('scanner_loupe_arm', [0, 0, 0], [-armLen, 0.012 * S, 0], 0.007 * S, matSteel, { parent: loupeOffset, embed: 0.006 * S });

        const loupeRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rLoupe * 0.72, -0.012 * S],
            [L.rLoupe, -0.012 * S],
            [L.rLoupe * 1.04, 0],
            [L.rLoupe, 0.012 * S],
            [L.rLoupe * 0.72, 0.012 * S],
            [L.rLoupe * 0.72, -0.012 * S]
        ], 20));
        const loupeRing = markNamedPart(makeMesh('scanner_aux_loupe_ring', loupeRingGeo, matBrass));
        loupeRing.rotation.x = Math.PI * 0.5;
        loupeRing.position.set(-armLen - L.rLoupe * 0.82, 0.012 * S, 0);
        loupeOffset.add(loupeRing);
        loupeRingGeo.dispose();

        const loupeGlassGeo = makeLatheProfile([
            [0, -0.007 * S], [L.rLoupe * 0.74, -0.003 * S], [L.rLoupe * 0.74, 0.003 * S], [0, 0.007 * S]
        ], 16);
        const loupeGlass = makeMesh('scanner_aux_loupe_glass', loupeGlassGeo, matGlass, false);
        loupeGlass.rotation.x = Math.PI * 0.5;
        loupeGlass.position.set(-armLen - L.rLoupe * 0.82, 0.012 * S, 0);
        loupeOffset.add(loupeGlass);
        loupeGlassGeo.dispose();
    }

    // 9. Structure Knob B: Twin Arcane Sensor Prongs + Base Stabilizer Fins
    if (L.hasSensorCrown) {
        for (const [pi, sx] of [-1, 1].entries()) {
            const tag = sx < 0 ? 'l' : 'r';
            const prongPts = [
                [sx * 0.046 * S, L.lensCenterY + L.rBezelOuter * 0.88, 0],
                [sx * 0.072 * S, L.coreCenterY + 0.002 * S, 0],
                [sx * 0.056 * S, L.coreCenterY + 0.044 * S, 0.008 * S]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.008 * S, 0.006 * S, 0.0035 * S], 10, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`scanner_sensor_prong_${tag}_${pi + 1}`, prongGeo, matBrass));
            prongGeo.dispose();

            const tipGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
            const tip = makeMesh(`scanner_prong_tip_${tag}`, tipGeo, matCore, false);
            tip.position.set(sx * 0.056 * S, L.coreCenterY + 0.044 * S, 0.008 * S);
            animGroup.add(tip);
            tipGeo.dispose();
        }

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.2));
        for (let fi = 0; fi < 4; fi++) {
            const ang = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
            const fin = makeMesh(`scanner_base_fin_${fi + 1}`, finGeo, matBrass);
            fin.position.set(Math.cos(ang) * (L.rBase * 0.82), 0.022 * S, Math.sin(ang) * (L.rBase * 0.82));
            fin.rotation.y = -ang;
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.gripMidY, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('vfx_lens', animGroup, [0, L.lensCenterY, L.bezelDepth * 0.55], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([baseMesh, gripMesh, yokeHub], { name: 'col_scanner_base', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider([bezelMesh, podMesh, crownBase], { name: 'col_scanner_optic', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}