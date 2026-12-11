// Asset: skeleton_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Ornate Gothic Skeleton Key — Sculpted Vinyl Skull Bow, Fluted Shaft, Ward Bit & Skinned Vault Tag
export const meta = {
    id: 'skeleton_key',
    name: 'Ornate Skeleton Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'unlock_key', 'quest_item'],
    sceneTags: ['key', 'skeleton_key', 'dungeon', 'loot', 'pickup', 'gothic', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'aged_brass', options: ['aged_brass', 'wrought_iron', 'gilded_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        toothCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasKeyTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vault Keeper Brass', values: { finish: 'aged_brass', accentColor: '', shaftLength: 1.0, toothCount: 4, hasKeyTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crypt Iron Key', values: { finish: 'wrought_iron', accentColor: '', shaftLength: 0.82, toothCount: 3, hasKeyTag: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Sovereign Relic Key', values: { finish: 'gilded_relic', accentColor: '#FF9E2C', shaftLength: 1.20, toothCount: 5, hasKeyTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Spectral Night Key', values: { finish: 'wrought_iron', accentColor: '#00E5FF', shaftLength: 1.05, toothCount: 4, hasKeyTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Skeleton Key', values: { finish: 'gilded_relic', accentColor: '#FF3B6B', shaftLength: 0.92, toothCount: 5, hasKeyTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'gothic_iron_padlock', 'arcane_soul_lantern', 'dungeon_warden_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, registerJoint,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['aged_brass', 'wrought_iron', 'gilded_relic'], 'aged_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.82, 1.22, 1.0);
    const toothCount = clampInt(options.toothCount, 3, 5, 4);
    const hasKeyTag = options.hasKeyTag !== undefined ? Boolean(options.hasKeyTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, toothCount, hasKeyTag, nightMode, scale: S });

    const rarityMap = { wrought_iron: 'rare', aged_brass: 'epic', gilded_relic: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: rarityMap[finish] || 'epic'
    });

    const PALETTES = {
        aged_brass: { metal: '#C89B4B', trim: '#5B4631', skull: '#EFE4CE', leather: '#5A3A22', wax: '#B8333E', glow: '#00E5FF' },
        wrought_iron: { metal: '#5C6470', trim: '#343A42', skull: '#E3DED3', leather: '#473429', wax: '#9E2A3A', glow: '#00E5FF' },
        gilded_relic: { metal: '#E4B84D', trim: '#7A5428', skull: '#FFF4DE', leather: '#6B3424', wax: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.aged_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tipH = 0.032 * S;
    const shaftH = 0.275 * S * shaftLength;
    const shaftTopY = tipH + shaftH;
    const collarBotY = shaftTopY - 0.012 * S;
    const collarH = 0.046 * S;
    const collarTopY = collarBotY + collarH;
    const rBow = 0.090 * S;
    const bowCenterY = collarTopY + rBow * 0.88;
    const totalH = bowCenterY + rBow + 0.046 * S;

    const L = strictLayout({
        S,
        shaftLength,
        toothCount,
        hasKeyTag,
        tipH,
        shaftH,
        shaftTopY,
        collarBotY,
        collarH,
        collarTopY,
        rTipBase: 0.030 * S,
        rShaft: 0.017 * S,
        rCollar: 0.032 * S,
        rBow,
        rBowTube: 0.0145 * S,
        bowCenterY,
        rSkull: rBow * 0.56,
        bitYBot: tipH + 0.014 * S,
        bitYTop: tipH + 0.114 * S,
        bitW: 0.106 * S,
        bitThick: 0.016 * S,
        totalH
    });

    const matMetal = makeMat('mat_key_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_key_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSkull = makeMat('mat_key_skull', 'organic_skin', {
        color: pal.skull, roughness: 0.54, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matSocketDark = makeMat('mat_key_cavity', 'stone_mineral', {
        color: '#232026', roughness: 0.88, metalness: 0.04
    });
    const matLeather = makeMat('mat_key_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm'
    });
    const matWax = makeMat('mat_key_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.18, metalness: 0.06, aoMode: 'warm'
    });
    const matCore = makeMat('mat_key_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matDecalSeal = makeCanvasDecal('mat_key_back_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#3B2E22';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E4B84D';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F3D68A';
        ctx.beginPath();
        ctx.arc(cx, cy - rad * 0.14, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.09, cy - rad * 0.04);
        ctx.lineTo(cx + rad * 0.09, cy - rad * 0.04);
        ctx.lineTo(cx + rad * 0.15, cy + rad * 0.32);
        ctx.lineTo(cx - rad * 0.15, cy + rad * 0.32);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.09)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#E4B84D';
        ctx.fillText('VII', cx, cy - rad * 0.74, rad * 0.7);
        ctx.fillText('REX', cx, cy + rad * 0.74, rad * 0.7);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.38 });

    const matDecalTag = makeCanvasDecal('mat_key_tag_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D9B675';
        ctx.lineWidth = w * 0.032;
        ctx.strokeRect(w * 0.09, h * 0.08, w * 0.82, h * 0.84);
        ctx.fillStyle = '#F5E4C3';
        ctx.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VAULT', w * 0.5, h * 0.30, w * 0.72);
        ctx.font = `bold ${Math.round(w * 0.22)}px serif`;
        ctx.fillStyle = '#E6B84C';
        ctx.fillText('07', w * 0.5, h * 0.54, w * 0.65);
        ctx.strokeStyle = '#C99B4B';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.72);
        ctx.lineTo(w * 0.78, h * 0.72);
        ctx.stroke();
    }, { width: 256, height: 320, roughness: 0.74, metalness: 0.04 });

    const matDecalTagBack = makeCanvasDecal('mat_key_tag_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#C89B4B';
        ctx.lineWidth = w * 0.026;
        ctx.setLineDash([12, 8]);
        ctx.strokeRect(w * 0.10, h * 0.09, w * 0.80, h * 0.82);
        ctx.setLineDash([]);
        ctx.fillStyle = '#E6D0A7';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRYPT', w * 0.5, h * 0.44, w * 0.70);
        ctx.fillText('MASTER', w * 0.5, h * 0.60, w * 0.70);
    }, { width: 256, height: 320, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.aged_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_key_metal) matByName.mat_key_metal.color.set(p.metal);
        if (matByName.mat_key_trim) matByName.mat_key_trim.color.set(p.trim);
        if (matByName.mat_key_skull) matByName.mat_key_skull.color.set(p.skull);
        if (matByName.mat_key_leather) matByName.mat_key_leather.color.set(p.leather);
        if (matByName.mat_key_wax) matByName.mat_key_wax.color.set(p.wax);
        if (matByName.mat_key_core) {
            matByName.mat_key_core.color.set(g);
            setDayEmissive(matByName.mat_key_core, g, 0.35);
            setNightEmissive(matByName.mat_key_core, g, 1.50);
        }
    });

    const shaftMidY = L.tipH + L.shaftH * 0.42;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTipBase, 0],
        [L.rTipBase * 1.04, L.tipH * 0.36],
        [L.rTipBase * 0.82, L.tipH * 0.68],
        [L.rShaft * 1.18, L.tipH],
        [L.rShaft, L.tipH + 0.012 * S],
        [L.rShaft, shaftMidY - 0.018 * S],
        [L.rShaft * 1.44, shaftMidY - 0.008 * S],
        [L.rShaft * 1.52, shaftMidY],
        [L.rShaft * 1.44, shaftMidY + 0.008 * S],
        [L.rShaft, shaftMidY + 0.018 * S],
        [L.rShaft, L.collarBotY],
        [L.rCollar * 0.96, L.collarBotY + 0.006 * S],
        [L.rCollar, L.collarBotY + L.collarH * 0.34],
        [L.rCollar * 0.84, L.collarBotY + L.collarH * 0.56],
        [L.rCollar * 1.08, L.collarBotY + L.collarH * 0.82],
        [L.rCollar * 0.88, L.collarTopY],
        [0, L.collarTopY + 0.006 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('key_turned_shaft', shaftGeo, matMetal)));
    shaftGeo.dispose();

    const baseBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTipBase * 0.76, L.tipH * 0.52],
        [L.rTipBase * 1.10, L.tipH * 0.58],
        [L.rTipBase * 1.10, L.tipH * 0.84],
        [L.rTipBase * 0.78, L.tipH * 0.90]
    ], 16));
    animGroup.add(makeMesh('key_base_trim_band', baseBandGeo, matTrim));
    baseBandGeo.dispose();

    const collarBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.82, L.collarBotY + L.collarH * 0.36],
        [L.rCollar * 1.14, L.collarBotY + L.collarH * 0.42],
        [L.rCollar * 1.14, L.collarBotY + L.collarH * 0.64],
        [L.rCollar * 0.82, L.collarBotY + L.collarH * 0.70]
    ], 16));
    animGroup.add(makeMesh('key_collar_trim_band', collarBandGeo, matTrim));
    collarBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`key_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rCollar * 1.10, L.collarBotY + L.collarH * 0.53, Math.sin(a) * L.rCollar * 1.10);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const gripY0 = L.tipH + L.shaftH * 0.50;
    const gripY1 = L.tipH + L.shaftH * 0.82;
    const gripGeo = wrapRibbonOnSurface(L.rShaft, gripY0, gripY1, {
        turns: 3.5, samples: 40, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.0018 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('key_leather_grip_wrap', gripGeo, matLeather)));
    gripGeo.dispose();

    const bowPts = [];
    const bowSegs = 28;
    for (let i = 0; i < bowSegs; i++) {
        const t = (i / bowSegs) * Math.PI * 2;
        const cosT = Math.cos(t);
        const sinT = Math.sin(t);
        const topPeak = sinT > 0 ? Math.pow(sinT, 3) * 0.018 * S : 0;
        const sidePinch = Math.abs(cosT) > 0.6 ? 0.006 * S * Math.sin(t * 2) : 0;
        const px = cosT * (L.rBow + sidePinch);
        const py = L.bowCenterY + sinT * L.rBow + topPeak;
        bowPts.push([px, py, 0]);
    }
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, L.rBowTube, 32, 10, { profile: 'round', closed: true }));
    animGroup.add(markNamedPart(makeMesh('key_gothic_bow_frame', bowGeo, matMetal)));
    bowGeo.dispose();

    const innerBowPts = [];
    for (let i = 0; i < 24; i++) {
        const t = (i / 24) * Math.PI * 2;
        const rIn = L.rBow * 0.80;
        innerBowPts.push([Math.cos(t) * rIn, L.bowCenterY + Math.sin(t) * rIn, 0]);
    }
    const innerBowGeo = makeTaperedTube(innerBowPts, L.rBowTube * 0.52, 26, 8, { profile: 'round', closed: true });
    animGroup.add(makeMesh('key_bow_inner_ring', innerBowGeo, matTrim));
    innerBowGeo.dispose();

    const crownFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.022 * S, 0.012 * S], [0.012 * S, 0.028 * S], [0.005 * S, 0.036 * S], [0, 0.038 * S]
    ], 12));
    const crownFinial = makeMesh('key_bow_crown_finial', crownFinialGeo, matMetal);
    crownFinial.position.set(0, L.bowCenterY + L.rBow + 0.010 * S, 0);
    animGroup.add(crownFinial);
    crownFinialGeo.dispose();

    const sideLugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.016 * S, 0.010 * S], [0.009 * S, 0.022 * S], [0, 0.025 * S]
    ], 10));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const lug = makeMesh(`key_bow_side_lug_${sideTag}`, sideLugGeo, matTrim);
        lug.position.set(sgn * (L.rBow + 0.005 * S), L.bowCenterY, 0);
        lug.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(lug);
    }
    sideLugGeo.dispose();

    const skullCy = L.bowCenterY + 0.005 * S;
    for (const [sIdx, pA, pB] of [
        [1, [-L.rBow * 0.94, L.bowCenterY, 0], [-L.rSkull * 0.55, skullCy, 0]],
        [2, [L.rBow * 0.94, L.bowCenterY, 0], [L.rSkull * 0.55, skullCy, 0]],
        [3, [0, L.bowCenterY + L.rBow * 0.96, 0], [0, skullCy + L.rSkull * 0.52, 0]],
        [4, [0, L.collarTopY - 0.004 * S, 0], [0, skullCy - L.rSkull * 0.65, 0]]
    ]) {
        makeStrutBetween(`key_bow_strut_${sIdx}`, pA, pB, 0.0075 * S, matTrim, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });
    }

    const craniumGeo = makeRoundedBox(L.rSkull * 1.44, L.rSkull * 1.24, L.rSkull * 1.06, L.rSkull * 0.36, 2, 2.5);
    const cranium = markNamedPart(makeMesh('key_skull_cranium', craniumGeo, matSkull));
    cranium.position.set(0, skullCy + L.rSkull * 0.12, 0);
    animGroup.add(cranium);
    craniumGeo.dispose();

    const jawGeo = makeRoundedBox(L.rSkull * 0.92, L.rSkull * 0.52, L.rSkull * 0.78, L.rSkull * 0.14, 2, 2.3);
    const jaw = makeMesh('key_skull_jaw', jawGeo, matSkull);
    jaw.position.set(0, skullCy - L.rSkull * 0.44, 0.004 * S);
    animGroup.add(jaw);
    jawGeo.dispose();

    const cheekGeo = makeRoundedBox(L.rSkull * 0.36, L.rSkull * 0.30, L.rSkull * 0.44, L.rSkull * 0.09, 1, 2.3);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const cheek = makeMesh(`key_skull_cheek_${tag}`, cheekGeo, matSkull);
        cheek.position.set(sgn * L.rSkull * 0.52, skullCy - L.rSkull * 0.14, L.rSkull * 0.24);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const socketGeo = new THREE.SphereGeometry(L.rSkull * 0.24, 12, 10);
    socketGeo.scale(1.06, 0.94, 0.55);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const eyeSock = makeMesh(`key_skull_socket_${tag}`, socketGeo, matSocketDark);
        eyeSock.position.set(sgn * L.rSkull * 0.31, skullCy + L.rSkull * 0.06, L.rSkull * 0.44);
        animGroup.add(eyeSock);
    }
    socketGeo.dispose();

    const noseGeo = makeRoundedBox(L.rSkull * 0.18, L.rSkull * 0.24, L.rSkull * 0.16, L.rSkull * 0.05, 1, 2.2);
    const nose = makeMesh('key_skull_nasal', noseGeo, matSocketDark);
    nose.position.set(0, skullCy - L.rSkull * 0.16, L.rSkull * 0.48);
    animGroup.add(nose);
    noseGeo.dispose();

    const toothGeo = makeRoundedBox(L.rSkull * 0.16, L.rSkull * 0.22, L.rSkull * 0.16, L.rSkull * 0.04, 1, 2.2);
    for (let t = -1; t <= 1; t++) {
        const tooth = makeMesh(`key_skull_tooth_${t + 2}`, toothGeo, matSkull);
        tooth.position.set(t * L.rSkull * 0.22, skullCy - L.rSkull * 0.50, L.rSkull * 0.36);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSkull * 1.18, L.rSkull * 1.18, 0.018 * S, 0.005 * S, 2, 2.3));
    const backPlate = markNamedPart(makeMesh('key_back_medallion_plate', backPlateGeo, matTrim));
    backPlate.position.set(0, skullCy, -L.rSkull * 0.48);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('key_back_seal_decal', backPlate, matDecalSeal, [L.rSkull * 0.96, L.rSkull * 0.96], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, skullCy, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSkull * 0.13, 0)));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const eyeGem = makeMesh(`key_skull_eye_gem_${tag}`, eyeGemGeo, matCore, false);
        eyeGem.position.set(sgn * L.rSkull * 0.31, L.rSkull * 0.06, L.rSkull * 0.50);
        corePivot.add(eyeGem);
    }
    eyeGemGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    crownGemGeo.scale(0.85, 1.35, 0.72);
    const crownGem = markNamedPart(makeMesh('key_crown_gem', crownGemGeo, matCore, false));
    crownGem.position.set(0, L.rBow + 0.022 * S, 0.008 * S);
    corePivot.add(crownGem);
    crownGemGeo.dispose();

    const bitH = L.bitYTop - L.bitYBot;
    const bitCy = (L.bitYBot + L.bitYTop) * 0.5;
    const bitPts = [
        [0, -bitH * 0.5],
        [L.bitW * 0.62, -bitH * 0.5],
        [L.bitW * 0.62, -bitH * 0.24],
        [L.bitW * 0.36, -bitH * 0.24],
        [L.bitW * 0.36, bitH * 0.24],
        [L.bitW * 0.62, bitH * 0.24],
        [L.bitW * 0.62, bitH * 0.5],
        [0, bitH * 0.5]
    ];
    const bitWebGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitPts, L.bitThick, 0.0035 * S, {
        axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    }));
    const bitWeb = markNamedPart(makeMesh('key_bit_web', bitWebGeo, matMetal));
    bitWeb.position.set(L.rShaft * 0.45, bitCy, 0);
    animGroup.add(bitWeb);
    bitWebGeo.dispose();

    const bitSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, bitH * 1.04, L.bitThick * 1.12, 0.004 * S, 2, 2.3));
    const bitSpine = makeMesh('key_bit_ward_spine', bitSpineGeo, matTrim);
    bitSpine.position.set(L.rShaft * 0.45 + L.bitW * 0.60, bitCy, 0);
    animGroup.add(bitSpine);
    bitSpineGeo.dispose();

    const toothStep = bitH / L.toothCount;
    for (let i = 0; i < L.toothCount; i++) {
        const ty = L.bitYBot + toothStep * (i + 0.5);
        const isEdge = i === 0 || i === L.toothCount - 1;
        const tLen = (isEdge ? 0.042 : (i % 2 === 0 ? 0.036 : 0.026)) * S;
        const tH = Math.min(toothStep * 0.62, 0.017 * S);
        const tGeo = bakeConvexEdgeHighlight(makeRoundedBox(tLen, tH, L.bitThick * 0.94, 0.003 * S, 1, 2.2));
        const toothMesh = makeMesh(`key_bit_tooth_${i + 1}`, tGeo, matMetal);
        toothMesh.position.set(L.rShaft * 0.45 + L.bitW * 0.60 + tLen * 0.5 - 0.004 * S, ty, 0);
        animGroup.add(toothMesh);
        tGeo.dispose();
    }

    const wardPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bitW * 0.46, 0.009 * S, L.bitThick * 0.72, 0.0025 * S, 1, 2.2));
    for (const [wIdx, wy] of [[1, bitCy - bitH * 0.10], [2, bitCy + bitH * 0.10]]) {
        const pin = makeMesh(`key_bit_ward_pin_${wIdx}`, wardPinGeo, matTrim);
        pin.position.set(L.rShaft * 0.45 + L.bitW * 0.34, wy, 0);
        animGroup.add(pin);
    }
    wardPinGeo.dispose();

    const counterLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.3));
    const counterLug = makeMesh('key_shaft_counter_lug', counterLugGeo, matTrim);
    counterLug.position.set(-(L.rShaft + 0.006 * S), bitCy, 0);
    animGroup.add(counterLug);
    counterLugGeo.dispose();

    if (L.hasKeyTag) {
        const lugX = -(L.rCollar + 0.008 * S);
        const lugY = L.collarBotY + L.collarH * 0.52;
        const eyeletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.3));
        const eyelet = makeMesh('key_tag_eyelet_lug', eyeletGeo, matMetal);
        eyelet.position.set(lugX, lugY, 0);
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const rSplit = 0.016 * S;
        const ringCx = lugX - rSplit * 0.72;
        const ringPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ringPts.push([ringCx + Math.cos(a) * rSplit, lugY - rSplit * 0.35 + Math.sin(a) * rSplit, 0]);
        }
        const splitRingGeo = makeTaperedTube(ringPts, 0.0038 * S, 18, 8, { profile: 'round', closed: true });
        animGroup.add(markNamedPart(makeMesh('key_tag_split_ring', splitRingGeo, matMetal)));
        splitRingGeo.dispose();

        const cordStartY = lugY - rSplit * 1.25;
        const cordLen = Math.min(0.112 * S, Math.max(0.068 * S, cordStartY - 0.135 * S));
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [ringCx - 0.004 * S, cordStartY, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-20, 20], z: [-25, 25] }
        });
        const cordPts = [
            [0, 0.004 * S, 0],
            [-0.008 * S, -cordLen * 0.34, 0.004 * S],
            [-0.014 * S, -cordLen * 0.68, -0.002 * S],
            [-0.016 * S, -cordLen, 0]
        ];
        const cordRig = makeSkinnedTube('key_tassel_cord', cordPts, 0.0048 * S, matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8
        });
        for (const b of cordRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-22, 22], y: [-18, 18], z: [-22, 22] }
            });
        }

        const tagW = 0.056 * S;
        const tagH = 0.076 * S;
        const tagD = 0.012 * S;
        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.004 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('key_vault_leather_tag', tagGeo, matLeather));
        tagMesh.position.set(cordRig.tipLocalPos[0], cordRig.tipLocalPos[1] - tagH * 0.44, cordRig.tipLocalPos[2]);
        cordRig.tipBone.add(tagMesh);
        tagGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.003 * S, -tagD * 0.62], [0.009 * S, -tagD * 0.62], [0.009 * S, tagD * 0.62], [0.003 * S, tagD * 0.62]
        ], 10));
        const grommet = makeMesh('key_tag_grommet', grommetGeo, matMetal);
        grommet.rotation.x = Math.PI * 0.5;
        grommet.position.set(cordRig.tipLocalPos[0], cordRig.tipLocalPos[1] - 0.005 * S, cordRig.tipLocalPos[2]);
        cordRig.tipBone.add(grommet);
        grommetGeo.dispose();

        mountSurfaceDecal('key_tag_front_decal', tagMesh, matDecalTag, [tagW * 0.88, tagH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('key_tag_back_decal', tagMesh, matDecalTagBack, [tagW * 0.88, tagH * 0.86], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const waxGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.0155 * S, 0.004 * S], [0.012 * S, 0.007 * S], [0.008 * S, 0.005 * S], [0, 0.006 * S]
        ], 14);
        const waxSeal = markNamedPart(makeMesh('key_tag_wax_seal', waxGeo, matWax));
        waxSeal.rotation.x = Math.PI * 0.5;
        waxSeal.position.set(
            cordRig.tipLocalPos[0] + tagW * 0.24,
            cordRig.tipLocalPos[1] - tagH * 0.78,
            cordRig.tipLocalPos[2] + tagD * 0.42
        );
        cordRig.tipBone.add(waxSeal);
        waxGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skeleton_key_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}