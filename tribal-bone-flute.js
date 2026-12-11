// Asset: tribal_bone_flute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Ceremonial vinyl-chibi tribal bone flute with carved totem sound-block, finger holes, and spirit core.
// Rig: handheld_showcase (grip-center at [0,0,0], sound bell +Y, optional skinned feather tassel).

export const meta = {
    id: 'tribal_bone_flute',
    name: 'Tribal Bone Flute',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'musical_focus'],
    sceneTags: ['instrument', 'flute', 'tribal', 'shaman', 'bone', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.80, step: 0.04 },
        totemCrestStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['minimal_ring', 'carved_fangs', 'antler_crown'] },
        hasSpiritFeathers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shaman Antler Flute', values: { rarity: 'legendary', accentColor: '', fluteLength: 0.64, totemCrestStyle: 'antler_crown', hasSpiritFeathers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Bone Whistle', values: { rarity: 'rare', accentColor: '', fluteLength: 0.48, totemCrestStyle: 'minimal_ring', hasSpiritFeathers: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Elder Spirit Pipe', values: { rarity: 'legendary', accentColor: '', fluteLength: 0.80, totemCrestStyle: 'antler_crown', hasSpiritFeathers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Spirit Flute', values: { rarity: 'epic', accentColor: '#00E5FF', fluteLength: 0.68, totemCrestStyle: 'carved_fangs', hasSpiritFeathers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hunter Fang Pipe', values: { rarity: 'epic', accentColor: '#FF9E2C', fluteLength: 0.56, totemCrestStyle: 'carved_fangs', hasSpiritFeathers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tribal_shaman_totem_staff', 'tribal_war_drum', 'shaman_feather_mask', 'carved_bone_amulet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeLatheProfile, makeSmoothBlob, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteLength = clamp(options.fluteLength, 0.48, 0.80, 0.64);
    const totemCrestStyle = pick(options.totemCrestStyle, ['minimal_ring', 'carved_fangs', 'antler_crown'], 'antler_crown');
    const hasSpiritFeathers = options.hasSpiritFeathers !== undefined ? Boolean(options.hasSpiritFeathers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, fluteLength, totemCrestStyle, hasSpiritFeathers, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bone: '#E8DEC8', boneDark: '#594738', leather: '#6B4226', wood: '#7E4F2C', brass: '#B68A58', feather: '#2F8F9D', glow: '#00E5FF' },
        epic: { bone: '#DDD2BF', boneDark: '#433638', leather: '#4D302E', wood: '#5C392E', brass: '#C48454', feather: '#8A4FD6', glow: '#B278FF' },
        legendary: { bone: '#F1E5CD', boneDark: '#5B4330', leather: '#5E361E', wood: '#7C4924', brass: '#D4A24C', feather: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fluteLen: fluteLength * S,
        yBot: -fluteLength * 0.36 * S,
        yTop: fluteLength * 0.64 * S,
        rBoneBase: 0.038 * S,
        rGrip: 0.025 * S,
        rMid: 0.029 * S,
        rBell: 0.052 * S,
        gripY0: -0.088 * S,
        gripY1: 0.078 * S,
        totemY: 0.125 * S,
        rHole: 0.0085 * S,
        rBead: 0.013 * S
    });

    const matBone = makeMat('mat_flute_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBoneDark = makeMat('mat_flute_bone_dark', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.84, metalness: 0.02, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_flute_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matWood = makeMat('mat_flute_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_flute_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFeather = makeMat('mat_flute_feather', 'cloth_accent', {
        color: pal.feather, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_flute_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flute_bone) matByName.mat_flute_bone.color.set(p.bone);
        if (matByName.mat_flute_bone_dark) matByName.mat_flute_bone_dark.color.set(p.boneDark);
        if (matByName.mat_flute_leather) matByName.mat_flute_leather.color.set(p.leather);
        if (matByName.mat_flute_wood) matByName.mat_flute_wood.color.set(p.wood);
        if (matByName.mat_flute_brass) matByName.mat_flute_brass.color.set(p.brass);
        if (matByName.mat_flute_feather) matByName.mat_flute_feather.color.set(p.feather);
        if (matByName.mat_flute_gem) {
            matByName.mat_flute_gem.color.set(g);
            setDayEmissive(matByName.mat_flute_gem, g, 0.30);
            setNightEmissive(matByName.mat_flute_gem, g, 1.45);
        }
    });

    // 1. Primary Carved Bone Shaft (Watertight Lathe Profile + Condyle Knuckles)
    const ySpan = L.yTop - L.yBot;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yBot],
        [L.rBoneBase * 0.72, L.yBot + 0.006 * S],
        [L.rBoneBase * 1.04, L.yBot + 0.024 * S],
        [L.rBoneBase * 0.92, L.yBot + 0.048 * S],
        [L.rGrip * 1.02, L.gripY0],
        [L.rGrip * 0.94, 0],
        [L.rGrip * 1.04, L.gripY1],
        [L.rMid * 1.02, L.yBot + ySpan * 0.56],
        [L.rMid * 1.12, L.yBot + ySpan * 0.78],
        [L.rBell * 0.82, L.yTop - 0.068 * S],
        [L.rBell * 1.06, L.yTop - 0.028 * S],
        [L.rBell * 1.02, L.yTop - 0.008 * S],
        [L.rBell * 0.78, L.yTop],
        [0, L.yTop]
    ], 18, null, 38), 0.10);
    const shaftMesh = markNamedPart(makeMesh('flute_bone_shaft', shaftGeo, matBone));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Recessed Dark Acoustic Bore Cap at Top Sound Bell (Top-Down Detail)
    const boreGeo = makeLatheProfile([
        [0, L.yTop - 0.022 * S],
        [L.rBell * 0.62, L.yTop - 0.022 * S],
        [L.rBell * 0.68, L.yTop + 0.004 * S],
        [0, L.yTop + 0.004 * S]
    ], 14, null, 30);
    animGroup.add(makeMesh('flute_bore_recess', boreGeo, matBoneDark));
    boreGeo.dispose();

    // Lower Mouthpiece Beak & Blow-Hole Rim
    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yBot - 0.032 * S],
        [L.rGrip * 0.52, L.yBot - 0.030 * S],
        [L.rGrip * 0.80, L.yBot - 0.008 * S],
        [L.rBoneBase * 0.84, L.yBot + 0.012 * S],
        [0, L.yBot + 0.012 * S]
    ], 14, [1.0, 1.0, 0.82], 35), 0.08);
    animGroup.add(markNamedPart(makeMesh('flute_mouthpiece_beak', mouthGeo, matWood)));
    mouthGeo.dispose();

    // Organic Bone Condyle Knuckles (Lower & Upper Epiphysis Lobes)
    const lowerCondyleGeo = makeSmoothBlob(0.025 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.05, scaleY: 0.85, scaleZ: 0.92, seed: 11 });
    const upperCondyleGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.4, scaleX: 1.10, scaleY: 0.88, scaleZ: 0.96, seed: 23 });
    for (const sx of [-1, 1]) {
        const lc = makeMesh(`flute_lower_condyle_${sx > 0 ? 'l' : 'r'}`, lowerCondyleGeo, matBone);
        lc.position.set(sx * 0.026 * S, L.yBot + 0.026 * S, 0);
        lc.rotation.z = sx * -0.18;
        animGroup.add(lc);

        const uc = makeMesh(`flute_upper_condyle_${sx > 0 ? 'l' : 'r'}`, upperCondyleGeo, matBone);
        uc.position.set(sx * 0.036 * S, L.yTop - 0.034 * S, 0);
        uc.rotation.z = sx * 0.22;
        animGroup.add(uc);
    }
    lowerCondyleGeo.dispose();
    upperCondyleGeo.dispose();

    // 2. Sculpted Spiral Leather Grip Wrap & Hammered Brass Ferrules
    const wrapGeo = wrapRibbonOnSurface(() => L.rGrip * 1.01, L.gripY0 + 0.006 * S, L.gripY1 - 0.006 * S, {
        turns: 5.5, samples: 56, thickness: 0.006 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('flute_leather_grip', wrapGeo, matLeather)));
    wrapGeo.dispose();

    const makeFerrule = (name, yCenter, rInner, hRing) => {
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yCenter - hRing * 0.5],
            [rInner + 0.006 * S, yCenter - hRing * 0.5],
            [rInner + 0.009 * S, yCenter],
            [rInner + 0.006 * S, yCenter + hRing * 0.5],
            [0, yCenter + hRing * 0.5]
        ], 16, null, 32), 0.12);
        const fMesh = makeMesh(name, fGeo, matBrass);
        animGroup.add(fMesh);
        fGeo.dispose();
        return fMesh;
    };
    markNamedPart(makeFerrule('flute_ferrule_lower', L.gripY0 - 0.004 * S, L.rGrip * 1.02, 0.022 * S));
    markNamedPart(makeFerrule('flute_ferrule_upper', L.gripY1 + 0.004 * S, L.rGrip * 1.04, 0.022 * S));
    const bellCollarMesh = markNamedPart(makeFerrule('flute_bell_collar', L.yTop - 0.068 * S, L.rBell * 0.84, 0.028 * S));

    // Chunky Brass Studs around Lower, Upper, and Bell Collars (360-deg Back-3/4 Polish)
    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rLow = L.rGrip * 1.02 + 0.008 * S;
        const stL = makeMesh(`flute_stud_low_${i}`, studGeo, matBrass);
        stL.position.set(Math.cos(ang) * rLow, L.gripY0 - 0.004 * S, Math.sin(ang) * rLow);
        animGroup.add(stL);

        const rBellCol = L.rBell * 0.84 + 0.0085 * S;
        const stB = makeMesh(`flute_stud_bell_${i}`, studGeo, matBrass);
        stB.position.set(Math.cos(ang) * rBellCol, L.yTop - 0.068 * S, Math.sin(ang) * rBellCol);
        animGroup.add(stB);
    }
    studGeo.dispose();

    // 3. Carved Hardwood Bird-Totem Sound Block (Fipple Fetish on +Z) + Leather Lashings
    const totemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.026 * S],
        [0.022 * S, -0.024 * S],
        [0.036 * S, -0.008 * S],
        [0.042 * S, 0.012 * S],
        [0.026 * S, 0.032 * S],
        [0.006 * S, 0.038 * S],
        [-0.012 * S, 0.028 * S]
    ], 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const totemBlock = markNamedPart(makeMesh('flute_totem_sound_block', totemGeo, matWood));
    totemBlock.position.set(0, L.totemY, L.rMid * 0.92);
    animGroup.add(totemBlock);
    totemGeo.dispose();

    // Recessed Sound Window Notch beneath Totem Beak
    const windowGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.003 * S, 2, 2.3);
    const soundWindow = makeMesh('flute_sound_window', windowGeo, matBoneDark);
    soundWindow.position.set(0, L.totemY + 0.040 * S, L.rMid * 0.88);
    animGroup.add(soundWindow);
    windowGeo.dispose();

    // Twin Leather Sinew Lashings securing the Totem Block all around the shaft
    const lashGeo = new THREE.TorusGeometry(L.rMid * 1.08, 0.0055 * S, 8, 18);
    for (const [idx, dy] of [-0.012 * S, 0.012 * S].entries()) {
        const lash = makeMesh(`flute_totem_lashing_${idx}`, lashGeo, matLeather);
        lash.position.set(0, L.totemY + dy, 0.004 * S);
        lash.rotation.x = Math.PI * 0.5;
        animGroup.add(lash);
    }
    lashGeo.dispose();

    // 4. Five Sculpted Front Finger Holes (+Z) + Rear Thumb Hole (-Z)
    const holeRimGeo = new THREE.TorusGeometry(L.rHole * 1.15, 0.0035 * S, 6, 12);
    const holeCoreGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rHole * 0.96, -0.006 * S],
        [L.rHole * 0.96, 0.003 * S],
        [0, 0.003 * S]
    ], 12, null, 25);

    const holeStartY = L.totemY + 0.068 * S;
    const holeEndY = L.yTop - 0.110 * S;
    const holeCount = 5;
    for (let i = 0; i < holeCount; i++) {
        const t = i / (holeCount - 1);
        const hy = holeStartY + (holeEndY - holeStartY) * t;
        const rLocal = L.rMid * (1.01 + 0.14 * t);

        const rim = makeMesh(`flute_hole_rim_${i}`, holeRimGeo, matBrass);
        rim.position.set(0, hy, rLocal);
        animGroup.add(rim);

        const core = makeMesh(`flute_hole_bore_${i}`, holeCoreGeo, matBoneDark);
        core.position.set(0, hy, rLocal - 0.002 * S);
        core.rotation.x = Math.PI * 0.5;
        animGroup.add(core);
    }
    // Rear Thumb Hole on -Z (Authentic Flute Ergonomics & Back-3/4 Polish)
    const thumbY = holeStartY + (holeEndY - holeStartY) * 0.25;
    const thumbRim = makeMesh('flute_thumb_hole_rim', holeRimGeo, matBrass);
    thumbRim.position.set(0, thumbY, -L.rMid * 1.05);
    animGroup.add(thumbRim);
    const thumbCore = makeMesh('flute_thumb_hole_bore', holeCoreGeo, matBoneDark);
    thumbCore.position.set(0, thumbY, -(L.rMid * 1.05 - 0.002 * S));
    thumbCore.rotation.x = -Math.PI * 0.5;
    animGroup.add(thumbCore);
    holeRimGeo.dispose();
    holeCoreGeo.dispose();

    // 5. Carved Tribal Medallion Plate + 256px Painted Tribal Chevron Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.45));
    const plaqueMesh = markNamedPart(makeMesh('flute_bell_plaque', plaqueGeo, matBone));
    plaqueMesh.position.set(0, L.yTop - 0.036 * S, L.rBell * 0.88);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const tribalDecalMat = makeCanvasDecal('mat_flute_tribal_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.boneDark;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.12, h * 0.22);
        ctx2d.lineTo(w * 0.50, h * 0.10);
        ctx2d.lineTo(w * 0.88, h * 0.22);
        ctx2d.moveTo(w * 0.12, h * 0.78);
        ctx2d.lineTo(w * 0.50, h * 0.90);
        ctx2d.lineTo(w * 0.88, h * 0.78);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.feather;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.26);
        ctx2d.lineTo(w * 0.74, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.74);
        ctx2d.lineTo(w * 0.26, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.04, transparent: true });
    mountSurfaceDecal('flute_tribal_crest_decal', plaqueMesh, tribalDecalMat, [0.044 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Spirit Core Pivot (Localized Emissive Focal Gem + Brass Claw Bezel)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yTop - 0.036 * S, L.rBell * 1.12], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), 0.12);
    corePivot.add(makeMesh('flute_spirit_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.019 * S, 0.0045 * S, 6, 12);
    const gemBezel = makeMesh('flute_gem_bezel', bezelGeo, matBrass);
    gemBezel.position.set(0, L.yTop - 0.036 * S, L.rBell * 1.08);
    animGroup.add(gemBezel);
    bezelGeo.dispose();

    // Subtle Spirit Rune Pips on Bell Collar (<= 10% Emissive Accent Rule)
    if (roleProfile.enableEnergyCore) {
        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.0055 * S, 0));
        for (const sx of [-1, 1]) {
            const pip = makeMesh(`flute_rune_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGem, false);
            pip.position.set(sx * (L.rBell * 0.94), L.yTop - 0.036 * S, L.rBell * 0.36);
            animGroup.add(pip);
        }
        pipGeo.dispose();
    }

    // 7. Structure Knob: Upper Totem Crest (minimal_ring | carved_fangs | antler_crown)
    if (totemCrestStyle === 'carved_fangs' || totemCrestStyle === 'antler_crown') {
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ang);
            const cz = Math.sin(ang);
            const rStart = L.rBell * 0.88;
            const fangGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [cx * rStart, L.yTop - 0.055 * S, cz * rStart],
                [cx * (rStart + 0.024 * S), L.yTop - 0.010 * S, cz * (rStart + 0.024 * S)],
                [cx * (rStart + 0.012 * S), L.yTop + 0.042 * S, cz * (rStart + 0.012 * S)]
            ], [0.011 * S, 0.0085 * S, 0.0025 * S], 10, 8, { capEnds: true }), 0.12);
            animGroup.add(makeMesh(`flute_crest_fang_${i}`, fangGeo, matBone));
            fangGeo.dispose();
        }
    }

    if (totemCrestStyle === 'antler_crown') {
        for (const sx of [-1, 1]) {
            const jitter = (rand() - 0.5) * 0.008 * S;
            const antlerMainGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [sx * L.rBell * 0.78, L.yTop - 0.038 * S, -0.004 * S],
                [sx * (L.rBell + 0.045 * S), L.yTop + 0.018 * S, -0.010 * S],
                [sx * (L.rBell + 0.082 * S), L.yTop + 0.082 * S + jitter, -0.006 * S],
                [sx * (L.rBell + 0.068 * S), L.yTop + 0.135 * S, 0.008 * S]
            ], [0.013 * S, 0.011 * S, 0.0075 * S, 0.003 * S], 12, 8, { capEnds: true }), 0.10);
            animGroup.add(markNamedPart(makeMesh(`flute_antler_main_${sx > 0 ? 'l' : 'r'}`, antlerMainGeo, matBone)));
            antlerMainGeo.dispose();

            const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [sx * (L.rBell + 0.056 * S), L.yTop + 0.040 * S, -0.008 * S],
                [sx * (L.rBell + 0.095 * S), L.yTop + 0.068 * S, 0.016 * S],
                [sx * (L.rBell + 0.105 * S), L.yTop + 0.098 * S, 0.022 * S]
            ], [0.0085 * S, 0.006 * S, 0.0025 * S], 8, 8, { capEnds: true }), 0.10);
            animGroup.add(makeMesh(`flute_antler_tine_${sx > 0 ? 'l' : 'r'}`, tineGeo, matBone));
            tineGeo.dispose();
        }
    }

    // Asymmetric Tribal Side Charm Beads on Bell Collar (+X Macro Focal Accent)
    const beadGeo = makeSmoothBlob(L.rBead, { wSeg: 8, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.0, seed: 37 });
    const sideLoopGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const sideLoop = makeMesh('flute_side_charm_loop', sideLoopGeo, matBrass);
    sideLoop.position.set(L.rBell * 0.94, L.yTop - 0.068 * S, 0);
    sideLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(sideLoop);
    sideLoopGeo.dispose();

    const sideBeadA = makeMesh('flute_side_bead_wood', beadGeo, matWood);
    sideBeadA.position.set(L.rBell * 1.06, L.yTop - 0.088 * S, 0.004 * S);
    animGroup.add(sideBeadA);
    const sideBeadB = makeMesh('flute_side_bead_gem', beadGeo, matGem, false);
    sideBeadB.position.set(L.rBell * 1.08, L.yTop - 0.110 * S, 0.006 * S);
    sideBeadB.scale.setScalar(0.78);
    animGroup.add(sideBeadB);

    // 8. Structure Knob: Hanging Skinned Spirit Feathers & Pommel Charm Tassel
    if (hasSpiritFeathers) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const charmRing = makeMesh('flute_pommel_charm_ring', ringGeo, matBrass);
        charmRing.position.set(0.014 * S, L.yBot - 0.014 * S, 0);
        animGroup.add(charmRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0.014 * S, L.yBot - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));

        const tasselBead = makeMesh('flute_tassel_bead', beadGeo, matWood);
        tasselBead.position.set(0, -0.010 * S, 0);
        tasselPivot.add(tasselBead);

        const featherA = makeSkinnedTube('flute_spirit_feather_main', [
            [0, -0.014 * S, 0],
            [0.010 * S, -0.072 * S, -0.008 * S],
            [0.018 * S, -0.145 * S, -0.014 * S]
        ], [0.008 * S, 0.024 * S, 0.005 * S], matFeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of featherA.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const quillGeo = makeTaperedTube([
            [-0.006 * S, -0.014 * S, 0.005 * S],
            [-0.018 * S, -0.064 * S, 0.014 * S],
            [-0.024 * S, -0.112 * S, 0.018 * S]
        ], [0.006 * S, 0.016 * S, 0.004 * S], 10, 6, { profile: 'ribbon', aspect: 0.22, capEnds: true });
        const featherB = makeMesh('flute_spirit_feather_accent', quillGeo, matBone);
        tasselPivot.add(featherB);
        quillGeo.dispose();
    }
    beadGeo.dispose();

    // 9. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, holeStartY + (holeEndY - holeStartY) * 0.45, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.yTop + 0.018 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flute_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}