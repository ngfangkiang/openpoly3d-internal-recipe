// Asset: tribal_bone_flute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'tribal_bone_flute',
    name: 'Tribal Bone Flute',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'musical_focus', 'energy_core'],
    sceneTags: ['flute', 'tribal', 'bone', 'instrument', 'shaman', 'wand', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.30, step: 0.10 },
        hasFeatherTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shaman Spirit Flute', values: { rarity: 'epic', accentColor: '', fluteLength: 0.56, bellFlare: 1.0, hasFeatherTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Bone Pipe', values: { rarity: 'rare', accentColor: '', fluteLength: 0.44, bellFlare: 0.80, hasFeatherTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Elder Totem Flute', values: { rarity: 'legendary', accentColor: '', fluteLength: 0.72, bellFlare: 1.30, hasFeatherTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Spirit Call', values: { rarity: 'legendary', accentColor: '#00E5FF', fluteLength: 0.60, bellFlare: 1.10, hasFeatherTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chieftain War Pipe', values: { rarity: 'rare', accentColor: '#FF9E2C', fluteLength: 0.48, bellFlare: 1.20, hasFeatherTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tribal_shaman_drum', 'bone_totem_staff', 'feathered_dreamcatcher', 'carved_horn_chalice'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeTaperedTube,
        makeFaceted, makeFeatherGeo, makeSkinnedTube, wrapRibbonOnSurface,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteLength = clamp(options.fluteLength, 0.44, 0.72, 0.56);
    const bellFlare = clamp(options.bellFlare, 0.80, 1.30, 1.0);
    const hasFeatherTassel = options.hasFeatherTassel !== undefined ? Boolean(options.hasFeatherTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, fluteLength, bellFlare, hasFeatherTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bone: '#E4DAC4', leather: '#5A3A22', cord: '#3B8C5A', wood: '#38261B', brass: '#9BA8B4', glow: '#2FD4B8' },
        epic: { bone: '#EFE6D5', leather: '#6E3B28', cord: '#C93B4B', wood: '#3B281C', brass: '#D4A24C', glow: '#FF9E2C' },
        legendary: { bone: '#F4ECD8', leather: '#7A4424', cord: '#D94E3B', wood: '#2F1F16', brass: '#E0AE4E', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = fluteLength * S;
    const L = strictLayout({
        S,
        fluteLen: len,
        botY: -len * 0.42,
        topY: len * 0.58,
        rMouth: 0.024 * S,
        rShaft: 0.025 * S,
        rBell: 0.036 * S * bellFlare,
        rHole: 0.0085 * S,
        rGem: 0.021 * S,
        gripY0: -0.082 * S,
        gripY1: 0.064 * S,
        totemThickX: 0.028 * S
    });

    const matBone = makeMat('mat_flute_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_flute_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCord = makeMat('mat_flute_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_flute_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.88, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_flute_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGem = makeMat('mat_flute_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flute_bone) matByName.mat_flute_bone.color.set(p.bone);
        if (matByName.mat_flute_leather) matByName.mat_flute_leather.color.set(p.leather);
        if (matByName.mat_flute_cord) matByName.mat_flute_cord.color.set(p.cord);
        if (matByName.mat_flute_brass) matByName.mat_flute_brass.color.set(p.brass);
        if (matByName.mat_flute_gem) {
            matByName.mat_flute_gem.color.set(g);
            setDayEmissive(matByName.mat_flute_gem, g, 0.35);
            setNightEmissive(matByName.mat_flute_gem, g, 1.45);
        }
    });

    const evalShaftRadius = (y) => {
        const t = clamp((y - L.botY) / L.fluteLen, 0, 1, 0.5);
        if (t < 0.14) return L.rMouth * (0.88 + 0.24 * Math.sin((t / 0.14) * Math.PI));
        if (t > 0.84) {
            const u = (t - 0.84) / 0.16;
            return L.rShaft * (1.10 - 0.10 * u) + (L.rBell - L.rShaft) * Math.pow(u, 0.85);
        }
        return L.rShaft * (0.94 + 0.16 * t + 0.05 * Math.sin(t * Math.PI * 2.0));
    };

    const boneProfile = [
        [0, L.botY],
        [L.rMouth * 0.56, L.botY],
        [L.rMouth * 0.86, L.botY + 0.014 * S],
        [L.rMouth * 1.18, L.botY + 0.040 * S],
        [L.rShaft * 0.96, L.botY + 0.082 * S],
        [L.rShaft * 1.04, 0],
        [L.rShaft * 0.98, 0.088 * S],
        [L.rShaft * 1.12, L.topY - 0.115 * S],
        [L.rBell * 1.04, L.topY - 0.055 * S],
        [L.rBell * 1.16, L.topY - 0.026 * S],
        [L.rBell * 1.00, L.topY],
        [L.rBell * 0.64, L.topY],
        [L.rBell * 0.56, L.topY - 0.058 * S],
        [0, L.topY - 0.066 * S]
    ];
    const boneGeo = bakeConvexEdgeHighlight(makeLatheProfile(boneProfile, 18, [1.0, 1.0, 1.05]), 0.08);
    const boneBody = markNamedPart(makeMesh('flute_bone_body', boneGeo, matBone));
    animGroup.add(boneBody);
    boneGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, L.topY - 0.064 * S],
        [L.rBell * 0.52, L.topY - 0.064 * S],
        [L.rBell * 0.52, L.topY - 0.054 * S],
        [0, L.topY - 0.054 * S]
    ], 12);
    animGroup.add(makeMesh('flute_bore_liner', boreGeo, matWood, false));
    boreGeo.dispose();

    const bellCondyleGeo = makeSmoothBlob(L.rBell * 0.44, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.08, seed: 11 });
    const mouthCondyleGeo = makeSmoothBlob(L.rMouth * 0.48, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.0, scaleX: 1.10, scaleY: 0.88, scaleZ: 1.02, seed: 23 });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const topCondyle = markNamedPart(makeMesh(`bone_condyle_top_${tag}`, bellCondyleGeo, matBone));
        topCondyle.position.set(sx * (L.rBell * 0.86), L.topY - 0.032 * S, -0.004 * S);
        animGroup.add(topCondyle);

        const botCondyle = makeMesh(`bone_condyle_bot_${tag}`, mouthCondyleGeo, matBone);
        botCondyle.position.set(sx * (L.rMouth * 0.82), L.botY + 0.038 * S, 0);
        animGroup.add(botCondyle);
    }
    bellCondyleGeo.dispose();
    mouthCondyleGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface((y) => evalShaftRadius(y) * 1.03, L.gripY0, L.gripY1, {
        turns: 4.5, samples: 56, thickness: 0.0065 * S, width: 0.021 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('flute_grip_wrap', gripWrapGeo, matLeather)));
    gripWrapGeo.dispose();

    const addRingLashing = (name, yPos, rTube, mat) => {
        const rRing = evalShaftRadius(yPos) * 1.04 + rTube * 0.45;
        const pts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            pts.push([Math.cos(a) * rRing, yPos, Math.sin(a) * rRing * 1.05]);
        }
        const geo = makeTaperedTube(pts, rTube, 20, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(name, geo, mat)));
        geo.dispose();
    };
    addRingLashing('lashing_grip_lower', L.gripY0 - 0.008 * S, 0.0068 * S, matCord);
    addRingLashing('lashing_grip_upper', L.gripY1 + 0.008 * S, 0.0068 * S, matCord);
    addRingLashing('lashing_bell_collar', L.topY - 0.072 * S, 0.0082 * S, matBrass);
    addRingLashing('lashing_mouth_collar', L.botY + 0.056 * S, 0.0062 * S, matBrass);

    const fippleY = L.botY + 0.092 * S;
    const fippleZ = evalShaftRadius(fippleY) * 1.02;
    const fippleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.020 * S, 0.005 * S, 2, 2.4));
    const fippleMesh = markNamedPart(makeMesh('flute_fipple_block', fippleGeo, matWood));
    fippleMesh.position.set(0, fippleY, fippleZ + 0.004 * S);
    animGroup.add(fippleMesh);
    fippleGeo.dispose();

    const fippleWinGeo = makeRecessedPanel(0.016 * S, 0.024 * S, 0.010 * S, 0.003 * S, 0.005 * S, 0.0015 * S, { upAxis: '+z' });
    const fippleWin = makeMesh('flute_fipple_window', fippleWinGeo, matBrass);
    fippleWin.position.set(0, fippleY + 0.002 * S, fippleZ + 0.013 * S);
    animGroup.add(fippleWin);
    fippleWinGeo.dispose();

    const totemY = L.gripY1 + 0.052 * S;
    const totemBaseZ = evalShaftRadius(totemY) * 0.96;
    const totemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.032 * S], [0.024 * S, -0.028 * S], [0.038 * S, -0.004 * S],
        [0.042 * S, 0.018 * S], [0.026 * S, 0.036 * S], [0.004 * S, 0.032 * S]
    ], L.totemThickX, 0.0045 * S, { axis: 'x', cornerRadius: 0.0045 * S, bevelSegments: 2 }), 0.14);
    const totemCrest = markNamedPart(makeMesh('flute_totem_crest', totemGeo, matWood));
    totemCrest.position.set(0, totemY, totemBaseZ);
    animGroup.add(totemCrest);
    totemGeo.dispose();

    addRingLashing('totem_lashing_band', totemY - 0.014 * S, 0.0058 * S, matLeather);

    const glyphMat = makeCanvasDecal('mat_flute_glyph', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.wood;
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.68);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.76, h * 0.68);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.56, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.34, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('totem_glyph_decal', totemCrest, glyphMat, [0.026 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const holeRimGeo = new THREE.TorusGeometry(L.rHole, 0.0032 * S, 6, 12);
    const holePlugGeo = makeLatheProfile([
        [0, 0], [L.rHole * 0.88, 0], [L.rHole * 0.88, 0.005 * S], [0, 0.005 * S]
    ], 10);
    const holeStartY = totemY + 0.056 * S;
    const holeEndY = L.topY - 0.105 * S;
    const holeCount = 5;
    for (let i = 0; i < holeCount; i++) {
        const u = holeCount > 1 ? i / (holeCount - 1) : 0.5;
        const hy = holeStartY + (holeEndY - holeStartY) * u;
        const hz = evalShaftRadius(hy) * 1.045;
        const rim = makeMesh(`tone_hole_rim_${i + 1}`, holeRimGeo, i % 2 === 0 ? matBrass : matBone);
        rim.position.set(0, hy, hz);
        animGroup.add(rim);

        const plug = makeMesh(`tone_hole_bore_${i + 1}`, holePlugGeo, matWood, false);
        plug.rotation.x = Math.PI * 0.5;
        plug.position.set(0, hy, hz - 0.0035 * S);
        animGroup.add(plug);
    }

    const thumbY = holeStartY + (holeEndY - holeStartY) * 0.72;
    const thumbZ = -evalShaftRadius(thumbY) * 1.045;
    const thumbRim = makeMesh('tone_hole_thumb_rim', holeRimGeo, matBrass);
    thumbRim.position.set(0, thumbY, thumbZ);
    animGroup.add(thumbRim);
    const thumbPlug = makeMesh('tone_hole_thumb_bore', holePlugGeo, matWood, false);
    thumbPlug.rotation.x = -Math.PI * 0.5;
    thumbPlug.position.set(0, thumbY, thumbZ + 0.0035 * S);
    animGroup.add(thumbPlug);
    holeRimGeo.dispose();
    holePlugGeo.dispose();

    const backSeamPts = [
        [0, L.gripY0 + 0.01 * S, -evalShaftRadius(L.gripY0) * 1.05],
        [0, 0, -evalShaftRadius(0) * 1.07],
        [0, L.gripY1 - 0.01 * S, -evalShaftRadius(L.gripY1) * 1.05],
        [0, holeStartY + 0.01 * S, -evalShaftRadius(holeStartY) * 1.05]
    ];
    const backSeamGeo = makeTaperedTube(backSeamPts, [0.005 * S, 0.006 * S, 0.006 * S, 0.0045 * S], 14, 6, {
        profile: 'd_trim', normalHint: [0, 0, -1]
    });
    animGroup.add(markNamedPart(makeMesh('flute_back_lacing_ridge', backSeamGeo, matLeather)));
    backSeamGeo.dispose();

    const hoopY = L.topY - 0.048 * S;
    const hoopCenterZ = L.rBell * 1.18 + L.rGem + 0.014 * S;
    const rHoop = L.rGem + 0.015 * S;
    const hoopPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        hoopPts.push([Math.cos(a) * rHoop, hoopY + Math.sin(a) * rHoop, hoopCenterZ]);
    }
    const hoopGeo = makeTaperedTube(hoopPts, 0.0055 * S, 20, 6, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('flute_spirit_hoop', hoopGeo, matBrass)));
    hoopGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `spirit_hoop_strut_${tag}`,
            [sx * (L.rBell * 0.55), hoopY, L.rBell * 0.85],
            [sx * (rHoop * 0.86), hoopY, hoopCenterZ],
            0.0048 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, hoopY, hoopCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    corePivot.add(makeMesh('flute_spirit_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rCollar = evalShaftRadius(L.topY - 0.072 * S) * 1.08;
        const riv = makeMesh(`flute_bell_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * rCollar, L.topY - 0.072 * S, Math.sin(a) * rCollar * 1.05);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    if (hasFeatherTassel) {
        const ringY = L.botY + 0.056 * S;
        const ringX = L.rMouth * 1.18;
        const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.0042 * S, 6, 12);
        const tasselRing = markNamedPart(makeMesh('flute_tassel_ring', ringGeo, matBrass));
        tasselRing.position.set(ringX, ringY, 0);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [ringX + 0.006 * S, ringY - 0.008 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));

        const beadGeo = makeLatheProfile([
            [0, -0.008 * S], [0.009 * S, -0.005 * S], [0.011 * S, 0], [0.009 * S, 0.005 * S], [0, 0.008 * S]
        ], 10);
        const bead1 = makeMesh('tassel_bead_1', beadGeo, matBone);
        bead1.position.set(0.002 * S, -0.014 * S, 0);
        tasselPivot.add(bead1);
        const bead2 = makeMesh('tassel_bead_2', beadGeo, roleProfile.enableEnergyCore ? matGem : matBrass);
        bead2.position.set(0.005 * S, -0.032 * S, -0.002 * S);
        tasselPivot.add(bead2);
        beadGeo.dispose();

        const tassel = makeSkinnedTube('flute_feather_plume', [
            [0, 0, 0], [0.010 * S, -0.068 * S, -0.008 * S], [0.016 * S, -0.142 * S, -0.014 * S]
        ], [0.011 * S, 0.022 * S, 0.006 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const accentFeatherGeo = makeFeatherGeo(0.095 * S, 0.026 * S, 0.005 * S, {
            side: 'l', droop: 0.012 * S, style: 'avian_organic'
        });
        const accentFeather = markNamedPart(makeMesh('flute_accent_feather', accentFeatherGeo, matBone));
        accentFeather.position.set(0.004 * S, -0.034 * S, 0.004 * S);
        accentFeather.rotation.set(Math.PI * 0.56, 0.22, -0.18);
        tasselPivot.add(accentFeather);
        accentFeatherGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.topY + 0.010 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flute_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}