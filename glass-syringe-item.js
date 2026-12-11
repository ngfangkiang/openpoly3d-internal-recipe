// Asset: glass_syringe_item | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Graduated borosilicate glass syringe pickup with opaque serum core, rubber double-O-ring piston, Luer-lock needle, and optional protective cage/cap.
// Blueprint: loot_pickup / handheld_showcase | auto-bottom | vinyl_chibi proportions

export const meta = {
    id: 'glass_syringe_item',
    name: 'Glass Syringe',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medical', 'alchemical_injector'],
    sceneTags: ['syringe', 'glass', 'medical', 'serum', 'stim', 'loot', 'pickup', 'alchemy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        serumType: { type: 'select', group: 'style', default: 'healing_emerald', options: ['healing_emerald', 'cryo_cyan', 'crimson_stim', 'amber_antidote'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.35, max: 0.88, step: 0.05 },
        hasMetalCage: { type: 'boolean', group: 'structure', default: true },
        hasNeedleCap: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Healing Syringe',
            values: { serumType: 'healing_emerald', accentColor: '', fillRatio: 0.72, hasMetalCage: true, hasNeedleCap: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Capped Field Micro-Dose',
            values: { serumType: 'cryo_cyan', accentColor: '', fillRatio: 0.40, hasMetalCage: false, hasNeedleCap: true, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Full-Charge Crimson Stim',
            values: { serumType: 'crimson_stim', accentColor: '', fillRatio: 0.88, hasMetalCage: true, hasNeedleCap: false, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Cryo Injector',
            values: { serumType: 'cryo_cyan', accentColor: '#00E5FF', fillRatio: 0.78, hasMetalCage: true, hasNeedleCap: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Amber Antidote',
            values: { serumType: 'amber_antidote', accentColor: '#FF9E2C', fillRatio: 0.58, hasMetalCage: false, hasNeedleCap: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'field_medkit_case', 'alchemical_vial_rack', 'biohazard_antidote_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const serumType = pick(options.serumType, ['healing_emerald', 'cryo_cyan', 'crimson_stim', 'amber_antidote'], 'healing_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.88, 0.72);
    const hasMetalCage = options.hasMetalCage !== undefined ? Boolean(options.hasMetalCage) : true;
    const hasNeedleCap = options.hasNeedleCap !== undefined ? Boolean(options.hasNeedleCap) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ serumType, accentColor, fillRatio, hasMetalCage, hasNeedleCap, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        healing_emerald: { serum: '#2BD97C', trim: '#C9A452', steel: '#BCC8D4', rubber: '#333A42', band: '#28B86B', cap: '#9FE8C4', code: 'RX-01' },
        cryo_cyan: { serum: '#00D4FF', trim: '#8FA4B8', steel: '#C4D0DC', rubber: '#2D3642', band: '#00A8E8', cap: '#9CE4FA', code: 'CR-04' },
        crimson_stim: { serum: '#E63956', trim: '#D49E48', steel: '#B4BFC9', rubber: '#383036', band: '#C92A44', cap: '#F4A6B4', code: 'ST-09' },
        amber_antidote: { serum: '#F59E2D', trim: '#B88940', steel: '#B8C2CC', rubber: '#3D352E', band: '#D97B18', cap: '#F7D29C', code: 'AT-07' }
    };
    const pal = PALETTES[serumType] || PALETTES.healing_emerald;
    const serumHex = resolveHex(accentColor, pal.serum);

    const barrelH = 0.240 * S;
    const usableH = 0.190 * S;
    const rodLen = 0.228 * S;
    const pistonThick = 0.028 * S;
    const pistonTopY = 0.022 * S + rodLen;
    const pistonBotY = pistonTopY - pistonThick;
    const serumH = usableH * fillRatio;
    const barrelTopY = pistonTopY + serumH + 0.016 * S;
    const barrelBotY = barrelTopY - barrelH;
    const serumBotY = pistonTopY + 0.002 * S;
    const serumTopY = barrelTopY - 0.014 * S;
    const hubBotY = barrelTopY + 0.010 * S;
    const hubTopY = hubBotY + 0.044 * S;
    const needleLen = 0.132 * S;
    const needleTopY = hubTopY + needleLen;

    const L = strictLayout({
        S,
        rThumb: 0.068 * S,
        rRodCore: 0.014 * S,
        rBarrel: 0.056 * S,
        rBarrelInner: 0.047 * S,
        rNeck: 0.022 * S,
        rNeedleBase: 0.0082 * S,
        rNeedleTip: 0.0030 * S,
        rCap: 0.026 * S,
        barrelH,
        usableH,
        rodLen,
        pistonThick,
        pistonBotY,
        pistonTopY,
        barrelBotY,
        barrelTopY,
        serumBotY,
        serumTopY,
        serumMidY: (serumBotY + serumTopY) * 0.5,
        serumHalfH: Math.max(0.018 * S, (serumTopY - serumBotY) * 0.5),
        hubBotY,
        hubTopY,
        needleLen,
        needleTopY,
        wingSpan: 0.148 * S,
        wingH: 0.016 * S,
        wingD: 0.056 * S
    });

    const matGlass = makeMat('mat_syringe_glass', 'glass_clear', {
        color: '#DCF4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matSerum = makeMat('mat_syringe_serum', 'emissive_core', {
        color: serumHex, roughness: 0.14, metalness: 0.04,
        emissive: serumHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: serumHex, dayEmissiveIntensity: 0.30,
        nightEmissive: serumHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSteel = makeMat('mat_syringe_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_syringe_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_syringe_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber'
    });
    const matBand = makeMat('mat_syringe_band', 'cloth_accent', {
        color: pal.band, roughness: 0.42, metalness: 0.08
    });
    const matTag = makeMat('mat_syringe_tag', 'cloth_accent', {
        color: '#F2E7D3', roughness: 0.78, metalness: 0.0, microKind: 'cloth'
    });
    const matCap = makeMat('mat_syringe_cap', 'glass_clear', {
        color: pal.cap, roughness: 0.20, metalness: 0.06,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });

    const matScaleDecal = makeCanvasDecal('mat_syringe_scale_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#1E293B';
        ctx.fillStyle = '#1E293B';
        ctx.lineCap = 'round';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.10);
        ctx.lineTo(w * 0.22, h * 0.90);
        ctx.stroke();

        const labels = ['50', '40', '30', '20', '10'];
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        for (let i = 0; i <= 20; i++) {
            const y = h * (0.12 + (i / 20) * 0.76);
            const major = i % 5 === 0;
            ctx.lineWidth = major ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(w * 0.22, y);
            ctx.lineTo(w * (major ? 0.56 : 0.40), y);
            ctx.stroke();
            if (major && labels[i / 5]) {
                ctx.fillText(labels[i / 5], w * 0.61, y, w * 0.34);
            }
        }
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('mL', w * 0.50, h * 0.055, w * 0.80);
    }, { width: 256, height: 512, roughness: 0.38, metalness: 0.05, transparent: true });

    const matBackLabel = makeCanvasDecal('mat_syringe_back_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = pal.band;
        ctx.fillRect(22, 22, w - 44, 58);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, 52, w * 0.78);

        ctx.fillStyle = pal.band;
        const cx = w * 0.5, cy = h * 0.48;
        ctx.fillRect(cx - 14, cy - 42, 28, 84);
        ctx.fillRect(cx - 42, cy - 14, 84, 28);

        ctx.fillStyle = '#334155';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('BOROSILICATE', w * 0.5, h * 0.76, w * 0.80);
        ctx.font = '18px sans-serif';
        ctx.fillText('STERILE 50mL', w * 0.5, h * 0.86, w * 0.80);
    }, { width: 256, height: 320, roughness: 0.62, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.serumType] || PALETTES.healing_emerald;
        const g = rHex(applied.accentColor, p.serum);
        if (matByName.mat_syringe_steel) matByName.mat_syringe_steel.color.set(p.steel);
        if (matByName.mat_syringe_trim) matByName.mat_syringe_trim.color.set(p.trim);
        if (matByName.mat_syringe_rubber) matByName.mat_syringe_rubber.color.set(p.rubber);
        if (matByName.mat_syringe_band) matByName.mat_syringe_band.color.set(p.band);
        if (matByName.mat_syringe_cap) matByName.mat_syringe_cap.color.set(p.cap);
        if (matByName.mat_syringe_serum) {
            matByName.mat_syringe_serum.color.set(g);
            setDayEmissive(matByName.mat_syringe_serum, g, 0.30);
            setNightEmissive(matByName.mat_syringe_serum, g, 1.35);
        }
    });

    // 1. Plunger Thumb-Pad Base (grounded at y = 0)
    const thumbRubberGeo = makeLatheProfile([
        [0, 0], [L.rThumb * 0.94, 0], [L.rThumb, 0.004 * S],
        [L.rThumb, 0.010 * S], [L.rThumb * 0.92, 0.011 * S], [0, 0.011 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('syringe_thumb_rubber', thumbRubberGeo, matRubber)));
    thumbRubberGeo.dispose();

    const thumbFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.009 * S], [L.rThumb * 0.96, 0.009 * S], [L.rThumb * 0.98, 0.016 * S],
        [L.rThumb * 0.88, 0.024 * S], [L.rRodCore * 1.90, 0.028 * S],
        [L.rRodCore * 1.65, 0.036 * S], [0, 0.036 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('syringe_thumb_flange', thumbFlangeGeo, matTrim)));
    thumbFlangeGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`syringe_thumb_stud_${i + 1}`, studGeo, matSteel);
        stud.position.set(Math.cos(a) * L.rThumb * 0.72, 0.024 * S, Math.sin(a) * L.rThumb * 0.72);
        animGroup.add(stud);
    }

    // 2. Cruciform Plunger Rod + Coupling Neck
    const rodCoreGeo = makeLatheProfile([
        [0, 0.026 * S], [L.rRodCore * 1.12, 0.026 * S],
        [L.rRodCore, L.pistonBotY + 0.006 * S], [0, L.pistonBotY + 0.006 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('syringe_plunger_core', rodCoreGeo, matSteel)));
    rodCoreGeo.dispose();

    const ribLen = Math.max(0.04 * S, L.pistonBotY - 0.032 * S);
    const ribGeo = makeRoundedBox(0.007 * S, ribLen, 0.022 * S, 0.0022 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`syringe_plunger_rib_${i + 1}`, ribGeo, matSteel);
        const ang = i * Math.PI * 0.5;
        rib.rotation.y = ang;
        rib.position.set(Math.sin(ang) * L.rRodCore * 0.95, 0.030 * S + ribLen * 0.5, Math.cos(ang) * L.rRodCore * 0.95);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const plungerNeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pistonBotY - 0.012 * S], [L.rRodCore * 1.55, L.pistonBotY - 0.012 * S],
        [L.rRodCore * 1.75, L.pistonBotY - 0.004 * S], [L.rBarrelInner * 0.68, L.pistonBotY + 0.006 * S],
        [0, L.pistonBotY + 0.006 * S]
    ], 14));
    animGroup.add(makeMesh('syringe_plunger_neck', plungerNeckGeo, matTrim));
    plungerNeckGeo.dispose();

    // 3. Double O-Ring Rubber Piston
    const pistonGeo = makeLatheProfile([
        [0, L.pistonBotY],
        [L.rBarrelInner * 0.86, L.pistonBotY],
        [L.rBarrelInner * 0.96, L.pistonBotY + 0.005 * S],
        [L.rBarrelInner * 0.82, L.pistonBotY + 0.012 * S],
        [L.rBarrelInner * 0.96, L.pistonBotY + 0.020 * S],
        [L.rBarrelInner * 0.84, L.pistonTopY - 0.003 * S],
        [0, L.pistonTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('syringe_rubber_piston', pistonGeo, matRubber)));
    pistonGeo.dispose();

    // 4. Lower Finger-Grip Collar & Twin Ergonomic Wings
    const fingerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.barrelBotY - 0.008 * S],
        [L.rBarrel * 1.18, L.barrelBotY - 0.008 * S],
        [L.rBarrel * 1.24, L.barrelBotY + 0.006 * S],
        [L.rBarrel * 1.16, L.barrelBotY + 0.018 * S],
        [L.rBarrel * 0.94, L.barrelBotY + 0.022 * S],
        [0, L.barrelBotY + 0.022 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('syringe_finger_collar', fingerCollarGeo, matTrim)));
    fingerCollarGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.wingH, L.wingD, 0.007 * S, 2, 2.35));
    const boltGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0.006 * S, 0.008 * S], [0, 0.008 * S]
    ], 6);
    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const wing = makeMesh(`syringe_finger_wing_${tag}`, wingGeo, matSteel);
        wing.position.set(sgn * (L.rBarrel * 1.12 + 0.018 * S), L.barrelBotY + 0.005 * S, 0);
        animGroup.add(markNamedPart(wing));

        const bolt = makeMesh(`syringe_wing_bolt_${tag}`, boltGeo, matTrim);
        bolt.position.set(sgn * (L.rBarrel * 1.18 + 0.020 * S), L.barrelBotY + 0.005 * S + L.wingH * 0.45, 0);
        animGroup.add(bolt);
    }
    wingGeo.dispose();
    boltGeo.dispose();

    // 5. Inner Opaque Serum Core + Meniscus + Micro-Bubbles (under core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.serumMidY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['y'], limitsDeg: { y: [-180, 180] }
    });

    const serumGeo = makeLatheProfile([
        [0, -L.serumHalfH],
        [L.rBarrelInner * 0.92, -L.serumHalfH],
        [L.rBarrelInner * 0.94, 0],
        [L.rBarrelInner * 0.92, L.serumHalfH - 0.004 * S],
        [L.rBarrelInner * 0.78, L.serumHalfH],
        [0, L.serumHalfH]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('syringe_inner_serum', serumGeo, matSerum, false)));
    serumGeo.dispose();

    const meniscusGeo = makeLatheProfile([
        [L.rBarrelInner * 0.68, L.serumHalfH - 0.004 * S],
        [L.rBarrelInner * 0.95, L.serumHalfH - 0.004 * S],
        [L.rBarrelInner * 0.95, L.serumHalfH + 0.002 * S],
        [L.rBarrelInner * 0.68, L.serumHalfH + 0.001 * S]
    ], 16);
    corePivot.add(makeMesh('syringe_serum_meniscus', meniscusGeo, matSerum, false));
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.016, -0.35, 0.014, 1.0],
        [2, -0.018, 0.12, -0.012, 0.85],
        [3, 0.008, 0.45, -0.018, 0.72],
        [4, -0.010, -0.10, 0.018, 0.90]
    ]) {
        const bub = makeMesh(`syringe_serum_bubble_${bi}`, bubbleGeo, matSerum, false);
        bub.position.set(bx * S, L.serumHalfH * byFrac * 0.72, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // 6. Outer Borosilicate Glass Barrel + Graduated Scale & Back Label Decals
    const glassGeo = makeLatheProfile([
        [0, L.barrelBotY],
        [L.rBarrel * 1.06, L.barrelBotY],
        [L.rBarrel, L.barrelBotY + 0.014 * S],
        [L.rBarrel, L.barrelTopY - 0.022 * S],
        [L.rBarrel * 0.84, L.barrelTopY - 0.006 * S],
        [L.rNeck * 1.05, L.barrelTopY + 0.006 * S],
        [L.rNeck * 0.96, L.barrelTopY + 0.022 * S],
        [0, L.barrelTopY + 0.022 * S]
    ], 22);
    const glassMesh = markNamedPart(makeMesh('syringe_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    mountSurfaceDecal('syringe_scale_decal', glassMesh, matScaleDecal, [L.rBarrel * 1.08, L.barrelH * 0.66], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.012 * S]
    });
    mountSurfaceDecal('syringe_back_label_decal', glassMesh, matBackLabel, [L.rBarrel * 0.96, L.barrelH * 0.44], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.012 * S]
    });

    // 7. Upper Shoulder Collar, Knurled Luer-Lock Hub & Precision Needle
    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.barrelTopY - 0.012 * S],
        [L.rBarrel * 1.08, L.barrelTopY - 0.012 * S],
        [L.rBarrel * 1.06, L.barrelTopY + 0.002 * S],
        [L.rNeck * 1.32, L.barrelTopY + 0.012 * S],
        [L.rNeck * 0.98, L.barrelTopY + 0.012 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('syringe_upper_collar', upperCollarGeo, matTrim)));
    upperCollarGeo.dispose();

    const luerHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hubBotY],
        [L.rNeck * 1.24, L.hubBotY],
        [L.rNeck * 1.28, L.hubBotY + 0.010 * S],
        [L.rNeck * 1.08, L.hubBotY + 0.016 * S],
        [L.rNeck * 1.18, L.hubBotY + 0.026 * S],
        [L.rNeck * 0.86, L.hubBotY + 0.034 * S],
        [L.rNeedleBase * 1.65, L.hubTopY],
        [0, L.hubTopY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('syringe_luer_hub', luerHubGeo, matSteel)));
    luerHubGeo.dispose();

    const gaugeBandGeo = makeLatheProfile([
        [L.rNeck * 1.06, L.hubBotY + 0.012 * S],
        [L.rNeck * 1.26, L.hubBotY + 0.012 * S],
        [L.rNeck * 1.26, L.hubBotY + 0.022 * S],
        [L.rNeck * 1.06, L.hubBotY + 0.022 * S]
    ], 16);
    animGroup.add(makeMesh('syringe_gauge_band', gaugeBandGeo, matBand));
    gaugeBandGeo.dispose();

    const needleGeo = makeLatheProfile([
        [0, L.hubTopY - 0.006 * S],
        [L.rNeedleBase, L.hubTopY - 0.006 * S],
        [L.rNeedleBase * 0.72, L.hubTopY + L.needleLen * 0.55],
        [L.rNeedleTip, L.needleTopY - 0.014 * S],
        [0, L.needleTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('syringe_needle_shaft', needleGeo, matSteel)));
    needleGeo.dispose();

    const bevelGeo = makeRoundedBox(L.rNeedleTip * 1.6, 0.018 * S, L.rNeedleTip * 0.9, L.rNeedleTip * 0.3, 1, 2.2);
    const bevelMesh = makeMesh('syringe_needle_bevel', bevelGeo, matSteel);
    bevelMesh.position.set(0, L.needleTopY - 0.009 * S, L.rNeedleTip * 0.35);
    bevelMesh.rotation.x = -0.22;
    animGroup.add(bevelMesh);
    bevelGeo.dispose();

    if (!hasNeedleCap) {
        const dropGeo = new THREE.SphereGeometry(0.0072 * S, 10, 8);
        const dropMesh = makeMesh('syringe_tip_droplet', dropGeo, matSerum, false);
        dropMesh.position.set(0, L.needleTopY + 0.005 * S, L.rNeedleTip * 0.5);
        dropMesh.scale.set(0.85, 1.35, 0.85);
        animGroup.add(dropMesh);
        dropGeo.dispose();
    }

    // 8. Optional Protective Metal Barrel Cage & Hanging Dosage Tag
    if (hasMetalCage) {
        const cageR = L.rBarrel + 0.010 * S;
        const cageAngles = [Math.PI / 3, Math.PI, (5 * Math.PI) / 3];
        for (let i = 0; i < cageAngles.length; i++) {
            const ang = cageAngles[i];
            const c = Math.cos(ang), s = Math.sin(ang);
            const barPts = [
                [c * cageR, L.barrelBotY + 0.010 * S, s * cageR],
                [c * (cageR + 0.003 * S), L.barrelBotY + L.barrelH * 0.5, s * (cageR + 0.003 * S)],
                [c * cageR, L.barrelTopY - 0.006 * S, s * cageR]
            ];
            const barGeo = makeTaperedTube(barPts, 0.0052 * S, 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`syringe_cage_bar_${i + 1}`, barGeo, matTrim));
            barGeo.dispose();

            const rivet = makeMesh(`syringe_cage_rivet_${i + 1}`, studGeo, matSteel);
            rivet.position.set(c * (cageR + 0.004 * S), L.barrelBotY + L.barrelH * 0.5, s * (cageR + 0.004 * S));
            animGroup.add(rivet);
        }

        const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [cageR - 0.004 * S, L.barrelBotY + L.barrelH * 0.48],
            [cageR + 0.005 * S, L.barrelBotY + L.barrelH * 0.48],
            [cageR + 0.005 * S, L.barrelBotY + L.barrelH * 0.52],
            [cageR - 0.004 * S, L.barrelBotY + L.barrelH * 0.52]
        ], 20));
        animGroup.add(makeMesh('syringe_cage_mid_band', midBandGeo, matTrim));
        midBandGeo.dispose();

        const tagMesh = makeMesh('syringe_dosage_tag', makeRoundedBox(0.010 * S, 0.048 * S, 0.032 * S, 0.003 * S, 1, 2.3), matTag);
        tagMesh.position.set(cageR + 0.011 * S, L.barrelBotY + L.barrelH * 0.68, 0);
        tagMesh.rotation.z = -0.10;
        animGroup.add(markNamedPart(tagMesh));

        const tagLoopGeo = makeTaperedTube([
            [cageR - 0.002 * S, L.barrelBotY + L.barrelH * 0.78, 0],
            [cageR + 0.011 * S, L.barrelBotY + L.barrelH * 0.76, 0],
            [cageR + 0.011 * S, L.barrelBotY + L.barrelH * 0.72, 0]
        ], 0.0026 * S, 6, 6);
        animGroup.add(makeMesh('syringe_tag_wire', tagLoopGeo, matSteel));
        tagLoopGeo.dispose();
    }
    studGeo.dispose();

    // 9. Optional Protective Translucent Needle Cap
    if (hasNeedleCap) {
        const capBotY = L.hubBotY + 0.006 * S;
        const capTopY = L.needleTopY + 0.020 * S;
        const capGeo = makeLatheProfile([
            [0, capBotY],
            [L.rCap, capBotY],
            [L.rCap * 0.94, capBotY + 0.030 * S],
            [L.rCap * 0.68, capTopY - 0.014 * S],
            [L.rCap * 0.48, capTopY],
            [0, capTopY]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('syringe_needle_cap', capGeo, matCap, false)));
        capGeo.dispose();

        const capClipGeo = makeRoundedBox(0.007 * S, 0.072 * S, 0.012 * S, 0.0025 * S, 1, 2.2);
        const capClip = makeMesh('syringe_cap_clip', capClipGeo, matBand);
        capClip.position.set(0, capBotY + 0.056 * S, L.rCap * 0.96);
        capClip.rotation.x = -0.06;
        animGroup.add(capClip);
        capClipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.barrelBotY + L.barrelH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_syringe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}