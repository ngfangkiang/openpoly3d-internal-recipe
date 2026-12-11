// Asset: medical_bandage_roll | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Upright vinyl-chibi gauze bandage roll with unspooled tail, satin medical wrapper,
// optional brushed-metal fastener clips, and optional companion mini-roll & sterile pad.

export const meta = {
    id: 'medical_bandage_roll',
    name: 'Medical Bandage Roll',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_heal'],
    sceneTags: ['bandage', 'medical', 'heal', 'consumable', 'loot', 'pickup', 'first_aid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variant: { type: 'select', group: 'style', default: 'classic_clinic', options: ['classic_clinic', 'field_tactical', 'arcane_salve'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rollHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.02 },
        hasFastenerClips: { type: 'boolean', group: 'structure', default: true },
        hasCompanionRoll: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinic First-Aid Kit',
            values: { variant: 'classic_clinic', accentColor: '', rollHeight: 0.30, hasFastenerClips: true, hasCompanionRoll: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Gauze Spool',
            values: { variant: 'classic_clinic', accentColor: '', rollHeight: 0.22, hasFastenerClips: false, hasCompanionRoll: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Field Medic Bundle',
            values: { variant: 'field_tactical', accentColor: '', rollHeight: 0.38, hasFastenerClips: true, hasCompanionRoll: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Salve Wrap',
            values: { variant: 'arcane_salve', accentColor: '#00E5FF', rollHeight: 0.32, hasFastenerClips: true, hasCompanionRoll: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tactical Trauma Pack',
            values: { variant: 'field_tactical', accentColor: '#FF9E2C', rollHeight: 0.28, hasFastenerClips: false, hasCompanionRoll: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['first_aid_medkit', 'antiseptic_spray_bottle', 'healing_potion_flask', 'field_medic_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variant = pick(options.variant, ['classic_clinic', 'field_tactical', 'arcane_salve'], 'classic_clinic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rollHeight = clamp(options.rollHeight, 0.22, 0.40, 0.30);
    const hasFastenerClips = options.hasFastenerClips !== undefined ? Boolean(options.hasFastenerClips) : true;
    const hasCompanionRoll = options.hasCompanionRoll !== undefined ? Boolean(options.hasCompanionRoll) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variant, accentColor, rollHeight, hasFastenerClips, hasCompanionRoll, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: variant === 'arcane_salve' ? 'epic' : variant === 'field_tactical' ? 'rare' : 'common'
    });

    const PALETTES = {
        classic_clinic: {
            gauze: '#F7F2E8',
            wrapper: '#FFFDF9',
            accent: '#D63B48',
            core: '#B58A5E',
            metal: '#C4CDD6',
            tape: '#EADCC4',
            glow: '#FF5E6C',
            code: 'MED-01'
        },
        field_tactical: {
            gauze: '#EAE1CE',
            wrapper: '#4D5D49',
            accent: '#E07A2F',
            core: '#8C6844',
            metal: '#7D8792',
            tape: '#C5B89B',
            glow: '#FF9E2C',
            code: 'TAC-04'
        },
        arcane_salve: {
            gauze: '#EEF6F8',
            wrapper: '#2F4D6B',
            accent: '#28C4D8',
            core: '#8E6B4F',
            metal: '#D4A24C',
            tape: '#D5E5EC',
            glow: '#00E5FF',
            code: 'ARC-09'
        }
    };
    const pal = PALETTES[variant] || PALETTES.classic_clinic;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rollH: rollHeight * S,
        rRoll: 0.112 * S,
        rCoreIn: 0.032 * S,
        rCoreOut: 0.041 * S,
        rWrapIn: 0.113 * S,
        rWrapOut: 0.121 * S,
        bandBotY: rollHeight * 0.24 * S,
        bandTopY: rollHeight * 0.76 * S,
        bandH: rollHeight * 0.52 * S,
        rMini: 0.064 * S,
        miniH: rollHeight * 0.62 * S,
        padW: 0.118 * S,
        padH: 0.026 * S,
        padD: 0.118 * S
    });

    const matGauze = makeMat('mat_bandage_gauze', 'cloth_accent', {
        color: pal.gauze, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCore = makeMat('mat_core_cardboard', 'wood_natural', {
        color: pal.core, roughness: 0.84, metalness: 0.0, microKind: 'wood', aoMode: 'warm'
    });
    const matWrapper = makeMat('mat_wrapper_paper', 'primary_surface', {
        color: pal.wrapper, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matAccent = makeMat('mat_accent_trim', 'secondary_trim', {
        color: accentHex, roughness: 0.38, metalness: 0.06
    });
    const matTape = makeMat('mat_medical_tape', 'cloth_accent', {
        color: pal.tape, roughness: 0.64, metalness: 0.0, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_clip_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_sterile_pip', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_bandage_label_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.wrapper;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = accentHex;
        ctx.fillRect(18, 18, w - 36, 16);
        ctx.fillRect(18, h - 34, w - 36, 16);

        const cx = w * 0.28;
        const cy = h * 0.50;
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(cx, cy, 74, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(cx - 17, cy - 46, 34, 92);
        ctx.fillRect(cx - 46, cy - 17, 92, 34);

        ctx.fillStyle = variant === 'classic_clinic' ? '#2A333D' : '#F6F8FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('STERILE', w * 0.48, h * 0.40, w * 0.46);

        ctx.font = 'bold 30px sans-serif';
        ctx.fillStyle = accentHex;
        ctx.fillText(`GAUZE · ${pal.code}`, w * 0.48, h * 0.62, w * 0.46);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.02, transparent: true });

    const matDecalBack = makeCanvasDecal('mat_bandage_label_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.wrapper;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        const fg = variant === 'classic_clinic' ? '#2E3742' : '#EEF3F7';
        ctx.fillStyle = fg;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`LOT ${pal.code}-26`, w * 0.5, h * 0.34, w * 0.8);

        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx.fillRect(88 + i * 19, h * 0.48, bw, 68);
        }
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variant] || PALETTES.classic_clinic;
        const acc = rHex(applied.accentColor, p.accent);
        const glw = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bandage_gauze) matByName.mat_bandage_gauze.color.set(p.gauze);
        if (matByName.mat_core_cardboard) matByName.mat_core_cardboard.color.set(p.core);
        if (matByName.mat_wrapper_paper) matByName.mat_wrapper_paper.color.set(p.wrapper);
        if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(acc);
        if (matByName.mat_medical_tape) matByName.mat_medical_tape.color.set(p.tape);
        if (matByName.mat_clip_metal) matByName.mat_clip_metal.color.set(p.metal);
        if (matByName.mat_sterile_pip) {
            matByName.mat_sterile_pip.color.set(glw);
            setDayEmissive(matByName.mat_sterile_pip, glw, 0.18);
            setNightEmissive(matByName.mat_sterile_pip, glw, 1.35);
        }
    });

    // 1. Primary Sculpted Gauze Roll (watertight hollow annular profile with concentric wound ridges)
    const rollGeo = makeLatheProfile([
        [L.rCoreOut, 0],
        [L.rRoll * 0.93, 0],
        [L.rRoll * 0.99, 0.008 * S],
        [L.rRoll * 1.01, L.rollH * 0.28],
        [L.rRoll * 1.015, L.rollH * 0.50],
        [L.rRoll * 1.01, L.rollH * 0.72],
        [L.rRoll * 0.99, L.rollH - 0.008 * S],
        [L.rRoll * 0.93, L.rollH],
        [L.rRoll * 0.84, L.rollH - 0.0035 * S],
        [L.rRoll * 0.78, L.rollH + 0.001 * S],
        [L.rRoll * 0.68, L.rollH - 0.0035 * S],
        [L.rRoll * 0.62, L.rollH + 0.001 * S],
        [L.rRoll * 0.52, L.rollH - 0.0025 * S],
        [L.rCoreOut + 0.004 * S, L.rollH],
        [L.rCoreOut, L.rollH - 0.004 * S],
        [L.rCoreOut, 0]
    ], 24);
    const rollMesh = markNamedPart(makeMesh('bandage_roll_body', rollGeo, matGauze));
    animGroup.add(rollMesh);
    rollGeo.dispose();

    // 2. Inner Cardboard Core Tube + Top Lip Rim (visible in top-down view)
    const coreGeo = makeLatheProfile([
        [L.rCoreIn, 0.003 * S],
        [L.rCoreOut + 0.001 * S, 0.003 * S],
        [L.rCoreOut + 0.001 * S, L.rollH + 0.005 * S],
        [L.rCoreIn, L.rollH + 0.005 * S],
        [L.rCoreIn, 0.003 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('bandage_cardboard_core', coreGeo, matCore)));
    coreGeo.dispose();

    const coreRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoreIn - 0.001 * S, L.rollH + 0.002 * S],
        [L.rCoreOut + 0.003 * S, L.rollH + 0.002 * S],
        [L.rCoreOut + 0.003 * S, L.rollH + 0.008 * S],
        [L.rCoreIn - 0.001 * S, L.rollH + 0.008 * S],
        [L.rCoreIn - 0.001 * S, L.rollH + 0.002 * S]
    ], 18));
    animGroup.add(makeMesh('bandage_core_rim_top', coreRimGeo, matCore));
    coreRimGeo.dispose();

    // 3. Satin Medical Paper Wrapper Band + Stepped Top/Bottom Accent Stripes
    const wrapGeo = makeLatheProfile([
        [L.rWrapIn, L.bandBotY],
        [L.rWrapOut, L.bandBotY + 0.003 * S],
        [L.rWrapOut, L.bandTopY - 0.003 * S],
        [L.rWrapIn, L.bandTopY],
        [L.rWrapIn, L.bandBotY]
    ], 24);
    const wrapperMesh = markNamedPart(makeMesh('bandage_wrapper_band', wrapGeo, matWrapper));
    animGroup.add(wrapperMesh);
    wrapGeo.dispose();

    const trimTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWrapOut - 0.001 * S, L.bandTopY - 0.018 * S],
        [L.rWrapOut + 0.0035 * S, L.bandTopY - 0.015 * S],
        [L.rWrapOut + 0.0035 * S, L.bandTopY - 0.004 * S],
        [L.rWrapOut - 0.001 * S, L.bandTopY - 0.002 * S],
        [L.rWrapOut - 0.001 * S, L.bandTopY - 0.018 * S]
    ], 24));
    animGroup.add(makeMesh('bandage_wrapper_trim_top', trimTopGeo, matAccent));
    trimTopGeo.dispose();

    const trimBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWrapOut - 0.001 * S, L.bandBotY + 0.002 * S],
        [L.rWrapOut + 0.0035 * S, L.bandBotY + 0.004 * S],
        [L.rWrapOut + 0.0035 * S, L.bandBotY + 0.015 * S],
        [L.rWrapOut - 0.001 * S, L.bandBotY + 0.018 * S],
        [L.rWrapOut - 0.001 * S, L.bandBotY + 0.002 * S]
    ], 24));
    animGroup.add(makeMesh('bandage_wrapper_trim_bot', trimBotGeo, matAccent));
    trimBotGeo.dispose();

    // 4. Unobstructed Front (+Z) & Back (-Z) Medical Decals
    mountSurfaceDecal('bandage_front_label_decal', wrapperMesh, matDecalFront, [L.rWrapOut * 1.18, L.bandH * 0.62], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('bandage_back_lot_decal', wrapperMesh, matDecalBack, [L.rWrapOut * 1.05, L.bandH * 0.56], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Left-Side (-X) Embossed 3D Medical Cross Medallion + Localized Sterile Glow Pip
    const crossBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.062 * S, 0.062 * S, 0.004 * S, 1, 2.4));
    const crossBase = makeMesh('bandage_side_medallion', crossBaseGeo, matWrapper);
    crossBase.position.set(-(L.rWrapOut + 0.003 * S), L.rollH * 0.50, 0);
    animGroup.add(crossBase);
    crossBaseGeo.dispose();

    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.044 * S, 0.015 * S, 0.003 * S, 1, 2.3));
    const crossV = makeMesh('bandage_cross_v', crossVGeo, matAccent);
    crossV.position.set(-(L.rWrapOut + 0.008 * S), L.rollH * 0.50, 0);
    animGroup.add(crossV);
    crossVGeo.dispose();

    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.015 * S, 0.044 * S, 0.003 * S, 1, 2.3));
    const crossH = makeMesh('bandage_cross_h', crossHGeo, matAccent);
    crossH.position.set(-(L.rWrapOut + 0.007 * S), L.rollH * 0.50, 0);
    animGroup.add(crossH);
    crossHGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
    const sterilePip = markNamedPart(makeMesh('bandage_sterile_pip', pipGeo, matGlow, false));
    sterilePip.position.set(0, L.bandTopY + 0.012 * S, L.rRoll + 0.004 * S);
    animGroup.add(sterilePip);
    pipGeo.dispose();

    // 6. Unspooled Trailing Bandage Ribbon (+X / +Z Hero Silhouette) + Stitched End Hem
    const tailY = L.rollH * 0.49;
    const tailPts = [
        [L.rRoll * 0.94, tailY, -0.022 * S],
        [L.rRoll + 0.018 * S, tailY, 0.042 * S],
        [L.rRoll + 0.072 * S, tailY, 0.095 * S],
        [L.rRoll + 0.132 * S, tailY, 0.068 * S]
    ];
    const tailGeo = makeLoftSurface(tailPts, [
        { t: 0.0, profile: 'rect', scaleX: L.rollH * 0.92, scaleY: 0.009 * S },
        { t: 0.45, profile: 'rect', scaleX: L.rollH * 0.90, scaleY: 0.008 * S },
        { t: 1.0, profile: 'rect', scaleX: L.rollH * 0.88, scaleY: 0.007 * S }
    ], { tubularSeg: 16, radialSeg: 8, normalHint: [0, 1, 0] });
    const tailMesh = markNamedPart(makeMesh('bandage_loose_tail', tailGeo, matGauze));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const hemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.rollH * 0.89, 0.012 * S, 0.003 * S, 1, 2.3));
    const hemMesh = makeMesh('bandage_tail_hem', hemGeo, matTape);
    hemMesh.position.set(L.rRoll + 0.133 * S, tailY, 0.067 * S);
    hemMesh.rotation.y = 0.45;
    animGroup.add(hemMesh);
    hemGeo.dispose();

    // 7. Vertical Gauze Seam Rib & Rear Adhesive Tape Tabs (back_34 storytelling)
    const seamGeo = makeRoundedBox(0.008 * S, L.rollH * 0.95, 0.014 * S, 0.003 * S, 1, 2.2);
    const seamMesh = makeMesh('bandage_spiral_seam', seamGeo, matGauze);
    seamMesh.position.set(L.rRoll * 0.97, L.rollH * 0.49, -0.026 * S);
    seamMesh.rotation.y = 0.24;
    animGroup.add(seamMesh);
    seamGeo.dispose();

    const tapeGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const tape1 = makeMesh('bandage_tape_strip_1', tapeGeo, matTape);
    tape1.position.set(-0.048 * S, L.bandTopY - 0.004 * S, -(L.rWrapOut + 0.002 * S));
    tape1.rotation.set(0, -0.40, 0.14);
    animGroup.add(tape1);

    const tape2 = makeMesh('bandage_tape_strip_2', tapeGeo, matTape);
    tape2.position.set(0.048 * S, L.bandBotY + 0.004 * S, -(L.rWrapOut + 0.002 * S));
    tape2.rotation.set(0, 0.40, -0.12);
    animGroup.add(tape2);
    tapeGeo.dispose();

    // 8. Optional Structure Knob 1: Chunky Brushed-Metal Bandage Fastener Clips
    if (hasFastenerClips) {
        const clipPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.026 * S, 0.003 * S, 1, 2.4));
        const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const toothGeo = new THREE.CylinderGeometry(0.0025 * S, 0.0035 * S, 0.012 * S, 6);

        const clipHeights = [L.rollH * 0.36, L.rollH * 0.64];
        clipHeights.forEach((cy, idx) => {
            const clip = markNamedPart(makeMesh(`bandage_clip_plate_${idx + 1}`, clipPlateGeo, matMetal));
            clip.position.set(L.rRoll + 0.024 * S, cy, 0.048 * S);
            clip.rotation.y = -0.68;
            animGroup.add(clip);

            const rivet = makeMesh(`bandage_clip_rivet_${idx + 1}`, rivetGeo, matAccent);
            rivet.position.set(L.rRoll + 0.031 * S, cy, 0.053 * S);
            animGroup.add(rivet);

            for (const dz of [-0.008 * S, 0.008 * S]) {
                const tooth = makeMesh(`bandage_clip_tooth_${idx + 1}_${dz > 0 ? 'a' : 'b'}`, toothGeo, matMetal);
                tooth.position.set(L.rRoll + 0.019 * S, cy, 0.045 * S + dz);
                tooth.rotation.z = Math.PI * 0.5;
                animGroup.add(tooth);
            }
        });

        const bridgeGeo = makeTaperedTube([
            [L.rRoll + 0.024 * S, clipHeights[0] + 0.014 * S, 0.048 * S],
            [L.rRoll + 0.029 * S, L.rollH * 0.50, 0.052 * S],
            [L.rRoll + 0.024 * S, clipHeights[1] - 0.014 * S, 0.048 * S]
        ], 0.006 * S, 8, 6, { profile: 'strap', aspect: 1.8 });
        animGroup.add(markNamedPart(makeMesh('bandage_clip_elastic_bridge', bridgeGeo, matTape)));
        bridgeGeo.dispose();

        clipPlateGeo.dispose();
        rivetGeo.dispose();
        toothGeo.dispose();
    }

    // 9. Optional Structure Knob 2: Companion Mini Gauze Roll & Folded Sterile Gauze Pad
    if (hasCompanionRoll) {
        const miniX = -(L.rRoll + L.rMini + 0.022 * S);
        const miniZ = -0.028 * S;
        const miniRollGeo = makeLatheProfile([
            [L.rCoreIn * 0.72, 0],
            [L.rMini * 0.92, 0],
            [L.rMini, 0.007 * S],
            [L.rMini * 1.015, L.miniH * 0.50],
            [L.rMini, L.miniH - 0.007 * S],
            [L.rMini * 0.92, L.miniH],
            [L.rMini * 0.65, L.miniH - 0.0025 * S],
            [L.rCoreIn * 0.72, L.miniH],
            [L.rCoreIn * 0.72, 0]
        ], 18);
        const miniRoll = markNamedPart(makeMesh('companion_roll_body', miniRollGeo, matGauze));
        miniRoll.position.set(miniX, 0, miniZ);
        animGroup.add(miniRoll);
        miniRollGeo.dispose();

        const miniCoreGeo = makeLatheProfile([
            [L.rCoreIn * 0.52, 0.003 * S],
            [L.rCoreIn * 0.74, 0.003 * S],
            [L.rCoreIn * 0.74, L.miniH + 0.004 * S],
            [L.rCoreIn * 0.52, L.miniH + 0.004 * S],
            [L.rCoreIn * 0.52, 0.003 * S]
        ], 14);
        const miniCore = makeMesh('companion_roll_core', miniCoreGeo, matCore);
        miniCore.position.set(miniX, 0, miniZ);
        animGroup.add(miniCore);
        miniCoreGeo.dispose();

        const miniBandGeo = makeLatheProfile([
            [L.rMini * 1.005, L.miniH * 0.30],
            [L.rMini * 1.015 + 0.005 * S, L.miniH * 0.32],
            [L.rMini * 1.015 + 0.005 * S, L.miniH * 0.68],
            [L.rMini * 1.005, L.miniH * 0.70],
            [L.rMini * 1.005, L.miniH * 0.30]
        ], 18);
        const miniBand = makeMesh('companion_roll_band', miniBandGeo, matAccent);
        miniBand.position.set(miniX, 0, miniZ);
        animGroup.add(miniBand);
        miniBandGeo.dispose();

        const padZ = -(L.rRoll + L.padD * 0.5 + 0.024 * S);
        const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.007 * S, 2, 2.35);
        const padMesh = markNamedPart(makeMesh('gauze_pad_folded', padGeo, matGauze));
        padMesh.position.set(0.032 * S, L.padH * 0.5, padZ);
        padMesh.rotation.y = 0.18;
        animGroup.add(padMesh);
        padGeo.dispose();

        const padSealGeo = makeRoundedBox(L.padW * 0.36, 0.004 * S, L.padD * 0.16, 0.0015 * S, 1, 2.2);
        const padSeal = makeMesh('gauze_pad_tape_seal', padSealGeo, matTape);
        padSeal.position.set(0.032 * S, L.padH + 0.001 * S, padZ);
        padSeal.rotation.y = 0.18;
        animGroup.add(padSeal);
        padSealGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rollH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bandage_roll_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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