// Asset: jade_dragon_pendant | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Coiled imperial jade Bi-disc dragon pendant on carved rosewood cradle with skinned silk tassel & spirit pearl core
export const meta = {
    id: 'jade_dragon_pendant',
    name: 'Jade Dragon Pendant',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_amulet', 'relic_talisman'],
    sceneTags: ['jade', 'dragon', 'pendant', 'amulet', 'talisman', 'relic', 'loot', 'pickup', 'ancient_china', 'fantasy', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        jadeVariant: { type: 'select', group: 'style', default: 'imperial_green', options: ['imperial_green', 'celadon_mist', 'crimson_jade', 'obsidian_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.18, step: 0.04 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        hasAuraRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Jade Relic', values: { jadeVariant: 'imperial_green', accentColor: '', discScale: 1.0, hasSilkTassel: true, hasAuraRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Celadon Charm', values: { jadeVariant: 'celadon_mist', accentColor: '', discScale: 0.84, hasSilkTassel: false, hasAuraRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Emperor Dragon Bi-Disc', values: { jadeVariant: 'imperial_green', accentColor: '#FF9E2C', discScale: 1.16, hasSilkTassel: true, hasAuraRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Spirit Jade', values: { jadeVariant: 'obsidian_jade', accentColor: '#00E5FF', discScale: 1.04, hasSilkTassel: true, hasAuraRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Court Amulet', values: { jadeVariant: 'crimson_jade', accentColor: '#FF9E2C', discScale: 0.96, hasSilkTassel: true, hasAuraRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['imperial_jade_seal', 'ancient_bronze_incense_burner', 'silk_lantern_charm', 'gilded_dragon_scroll'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg, rand,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedTube, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const jadeVariant = pick(options.jadeVariant, ['imperial_green', 'celadon_mist', 'crimson_jade', 'obsidian_jade'], 'imperial_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discScale = clamp(options.discScale, 0.84, 1.18, 1.0);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const hasAuraRing = options.hasAuraRing !== undefined ? Boolean(options.hasAuraRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ jadeVariant, accentColor, discScale, hasSilkTassel, hasAuraRing, nightMode, scale: S });

    const rarityMap = { celadon_mist: 'rare', imperial_green: 'epic', crimson_jade: 'legendary', obsidian_jade: 'epic' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[jadeVariant] || 'epic'
    });

    const PALETTES = {
        imperial_green: { jade: '#248A5E', relief: '#54C08A', gold: '#D8A64A', silk: '#B8293D', pearl: '#7CF7C8', eye: '#E63946', wood: '#5A2C22' },
        celadon_mist: { jade: '#6FA996', relief: '#A7D8C5', gold: '#C9B37E', silk: '#2F6FD6', pearl: '#A8F0FF', eye: '#FF9E2C', wood: '#6B422E' },
        crimson_jade: { jade: '#9E2B3B', relief: '#D85A6A', gold: '#E2B454', silk: '#D4A24C', pearl: '#FFB85C', eye: '#00E5FF', wood: '#46221C' },
        obsidian_jade: { jade: '#22383A', relief: '#3D7A74', gold: '#D4A24C', silk: '#8C2338', pearl: '#00E5FF', eye: '#FF3B6B', wood: '#382220' }
    };
    const pal = PALETTES[jadeVariant] || PALETTES.imperial_green;
    const pearlHex = resolveHex(accentColor, pal.pearl);

    const rDisc = 0.132 * discScale * S;
    const rHole = rDisc * 0.34;
    const discThick = 0.032 * S;
    const standH = 0.068 * S;
    const discCenterY = standH + rDisc + 0.006 * S;
    const maxBodyOuterR = rDisc + 0.028 * S;
    const rRingInner = maxBodyOuterR + 0.030 * S;
    const rRingOuter = rRingInner + 0.014 * S;

    const L = strictLayout({
        S, discScale, rDisc, rHole, discThick, standH, discCenterY,
        standW: rDisc * 1.48,
        standD: 0.112 * S,
        rPearl: rHole * 0.56,
        rBail: 0.028 * S,
        rCord: 0.0085 * S,
        maxBodyOuterR, rRingInner, rRingOuter,
        tasselAnchorX: rDisc + 0.018 * S,
        tasselAnchorY: discCenterY - rDisc * 0.24
    });

    const matJade = makeMat('mat_jade_primary', 'stone_mineral', {
        color: pal.jade, roughness: 0.22, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matRelief = makeMat('mat_jade_relief', 'secondary_trim', {
        color: pal.relief, roughness: 0.26, metalness: 0.04,
        clearcoat: 0.45, clearcoatRoughness: 0.20, aoMode: 'warm'
    });
    const matGold = makeMat('mat_gilded_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_rosewood_stand', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matSilk = makeMat('mat_silk_cord', 'cloth_accent', {
        color: pal.silk, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matVelvet = makeMat('mat_velvet_liner', 'cloth_accent', {
        color: '#461C28', roughness: 0.90, metalness: 0.0, microKind: 'cloth'
    });
    const matEye = makeMat('mat_dragon_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.14
    });
    const matPearl = makeMat('mat_spirit_pearl', 'emissive_core', {
        color: pearlHex, roughness: 0.12, metalness: 0.10,
        emissive: pearlHex, emissiveIntensity: nightMode ? 1.45 : 0.36,
        dayEmissive: pearlHex, dayEmissiveIntensity: 0.36,
        nightEmissive: pearlHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matAuraRing = makeMat('mat_aura_ring', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });

    const matRearSeal = makeCanvasDecal('mat_rear_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D6B4A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx + Math.cos(a) * rad * 0.76, cy + Math.sin(a) * rad * 0.76);
            ctx.rotate(a + Math.PI * 0.5);
            ctx.fillStyle = '#E6B84C';
            ctx.fillRect(-w * 0.045, -h * 0.012, w * 0.09, h * 0.024);
            ctx.restore();
        }
        ctx.fillStyle = '#F7DF9C';
        ctx.font = `bold ${Math.round(w * 0.20)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('龍', cx, cy + h * 0.02, w * 0.42);
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.jadeVariant] || PALETTES.imperial_green;
        const g = rHex(applied.accentColor, p.pearl);
        if (matByName.mat_jade_primary) matByName.mat_jade_primary.color.set(p.jade);
        if (matByName.mat_jade_relief) matByName.mat_jade_relief.color.set(p.relief);
        if (matByName.mat_gilded_gold) matByName.mat_gilded_gold.color.set(p.gold);
        if (matByName.mat_aura_ring) matByName.mat_aura_ring.color.set(p.gold);
        if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.silk);
        if (matByName.mat_rosewood_stand) matByName.mat_rosewood_stand.color.set(p.wood);
        if (matByName.mat_dragon_eye) matByName.mat_dragon_eye.color.set(p.eye);
        if (matByName.mat_spirit_pearl) {
            matByName.mat_spirit_pearl.color.set(g);
            setDayEmissive(matByName.mat_spirit_pearl, g, 0.36);
            setNightEmissive(matByName.mat_spirit_pearl, g, 1.45);
        }
    });

    // 1. Carved Rosewood & Brass Relic Cradle Base
    const baseFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, 0.028 * S, L.standD, 0.009 * S, 2, 2.35));
    const baseFoot = markNamedPart(makeMesh('pendant_stand_base', baseFootGeo, matWood));
    baseFoot.position.set(0, 0.014 * S, 0);
    animGroup.add(baseFoot);
    baseFootGeo.dispose();

    const baseTierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.84, 0.026 * S, L.standD * 0.82, 0.008 * S, 2, 2.35));
    const baseTier = makeMesh('pendant_stand_tier', baseTierGeo, matWood);
    baseTier.position.set(0, 0.036 * S, 0);
    animGroup.add(baseTier);
    baseTierGeo.dispose();

    const velvetPadGeo = makeRoundedBox(L.standW * 0.68, 0.012 * S, L.standD * 0.56, 0.004 * S, 2, 2.4);
    const velvetPad = makeMesh('pendant_stand_velvet', velvetPadGeo, matVelvet);
    velvetPad.position.set(0, 0.052 * S, 0);
    animGroup.add(velvetPad);
    velvetPadGeo.dispose();

    const cornerFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.4));
    for (const [ci, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const cap = makeMesh(`pendant_stand_corner_${ci}`, cornerFootGeo, matGold);
        cap.position.set(sx * (L.standW * 0.5 - 0.008 * S), 0.012 * S, sz * (L.standD * 0.5 - 0.008 * S));
        animGroup.add(cap);
    }
    cornerFootGeo.dispose();

    for (const [si, sgn] of [['l', 1], ['r', -1]]) {
        const armPts = [
            [sgn * L.standW * 0.30, 0.044 * S, 0],
            [sgn * (L.rDisc * 0.56), L.standH + 0.010 * S, 0],
            [sgn * (L.rDisc * 0.72), L.standH + 0.042 * S, 0]
        ];
        const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.011 * S, 0.009 * S, 0.007 * S], 10, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] }));
        animGroup.add(makeMesh(`pendant_cradle_arm_${si}`, armGeo, matGold));
        armGeo.dispose();
    }

    // 2. Carved Imperial Jade Bi-Disc Medallion (with real through-hole)
    const segDisc = lodSeg(28, 18);
    const segHole = lodSeg(20, 14);
    const outerPts = [];
    for (let i = 0; i < segDisc; i++) {
        const a = (i / segDisc) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rDisc, Math.sin(a) * L.rDisc]);
    }
    const holePts = [];
    for (let i = 0; i < segHole; i++) {
        const a = -(i / segHole) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rHole, Math.sin(a) * L.rHole]);
    }
    const discGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.discThick, 0.007 * S, {
        axis: 'z', holes: [holePts], bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    }));
    const jadeDisc = markNamedPart(makeMesh('pendant_jade_disc', discGeo, matJade));
    jadeDisc.position.set(0, L.discCenterY, 0);
    animGroup.add(jadeDisc);
    discGeo.dispose();

    // Inner Gilded Aperture Collar & Outer Rim Filigree Clasps
    const innerRimPts = [];
    const segCollar = lodSeg(22, 14);
    for (let i = 0; i <= segCollar; i++) {
        const a = (i / segCollar) * Math.PI * 2;
        innerRimPts.push([Math.cos(a) * (L.rHole + 0.004 * S), L.discCenterY + Math.sin(a) * (L.rHole + 0.004 * S), 0]);
    }
    const innerCollarGeo = bakeConvexEdgeHighlight(makeTaperedTube(innerRimPts, 0.0075 * S, segCollar, 8, { closed: true, profile: 'round' }));
    animGroup.add(makeMesh('pendant_inner_bezel', innerCollarGeo, matGold));
    innerCollarGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, L.discThick + 0.018 * S, 0.006 * S, 2, 2.35));
    for (const [ci, ang] of [['top', Math.PI * 0.5], ['bot', -Math.PI * 0.5], ['left', 0], ['right', Math.PI]]) {
        const clasp = makeMesh(`pendant_rim_clasp_${ci}`, claspGeo, matGold);
        clasp.position.set(Math.cos(ang) * (L.rDisc + 0.003 * S), L.discCenterY + Math.sin(ang) * (L.rDisc + 0.003 * S), 0);
        clasp.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // 3. Hero Coiled Jade Dragon High-Relief (+Z Front Face)
    const rCoil = L.rDisc * 0.67;
    const zFront = L.discThick * 0.44;
    const dragonBodyPts = [];
    const dragonBodyRadii = [];
    const bodySteps = 18;
    for (let i = 0; i <= bodySteps; i++) {
        const u = i / bodySteps;
        const ang = (0.72 - u * 1.48) * Math.PI;
        const rMod = rCoil + Math.sin(u * Math.PI * 3.0) * 0.011 * S;
        const zMod = zFront + Math.sin(u * Math.PI) * 0.009 * S;
        dragonBodyPts.push([Math.cos(ang) * rMod, L.discCenterY + Math.sin(ang) * rMod, zMod]);
        const rad = (0.0175 * (1.0 - 0.52 * u) + 0.005 * Math.sin(u * Math.PI)) * S;
        dragonBodyRadii.push(rad);
    }
    const dragonBodyGeo = bakeConvexEdgeHighlight(makeTaperedTube(dragonBodyPts, dragonBodyRadii, lodSeg(26, 16), lodSeg(10, 8), { profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh('pendant_dragon_body', dragonBodyGeo, matRelief)));
    dragonBodyGeo.dispose();

    // Dorsal Spine Crests along the coiled dragon back
    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.3, 0.55));
    for (let i = 0; i < 8; i++) {
        const u = 0.10 + (i / 7) * 0.72;
        const ang = (0.72 - u * 1.48) * Math.PI;
        const rSpine = rCoil + 0.016 * S + Math.sin(u * Math.PI * 3.0) * 0.008 * S;
        const crest = makeMesh(`pendant_dragon_spine_${i + 1}`, crestGeo, matGold);
        crest.position.set(Math.cos(ang) * rSpine, L.discCenterY + Math.sin(ang) * rSpine, zFront + 0.005 * S);
        crest.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(crest);
    }
    crestGeo.dispose();

    // Sculpted Dragon Head gazing toward the central Spirit Pearl
    const headAng = 0.76 * Math.PI;
    const headPosX = Math.cos(headAng) * (rCoil - 0.008 * S);
    const headPosY = L.discCenterY + Math.sin(headAng) * (rCoil - 0.008 * S);
    const headPivot = mountPivotAtLocal('dragon_head_relief', animGroup, [headPosX, headPosY, zFront + 0.012 * S]);
    const headOffset = makeOffsetGroup(headPivot, 'dragon_head_offset', { rot: [0.08, 0.18, -0.58] });

    const craniumGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.024 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05, seed: 17 }));
    headOffset.add(markNamedPart(makeMesh('pendant_dragon_head', craniumGeo, matRelief)));
    craniumGeo.dispose();

    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.022 * S, 0.007 * S, 2, 2.3, 0.82));
    const snout = makeMesh('pendant_dragon_snout', snoutGeo, matRelief);
    snout.position.set(0.022 * S, -0.004 * S, 0.004 * S);
    headOffset.add(snout);
    snoutGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
    for (const [ei, ey, ez] of [['front', 0.008 * S, 0.015 * S], ['side', 0.008 * S, -0.010 * S]]) {
        const eye = makeMesh(`pendant_dragon_eye_${ei}`, eyeGeo, matEye);
        eye.position.set(0.008 * S, ey, ez);
        headOffset.add(eye);
    }
    eyeGeo.dispose();

    for (const [hi, sz] of [['l', 1], ['r', -1]]) {
        const hornPts = [
            [-0.008 * S, 0.014 * S, sz * 0.009 * S],
            [-0.026 * S, 0.026 * S, sz * 0.016 * S],
            [-0.044 * S, 0.030 * S, sz * 0.012 * S]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.0052 * S, 0.0038 * S, 0.0018 * S], 8, 6));
        headOffset.add(makeMesh(`pendant_dragon_horn_${hi}`, hornGeo, matGold));
        hornGeo.dispose();

        const whiskPts = [
            [0.032 * S, -0.004 * S, sz * 0.009 * S],
            [0.046 * S, 0.008 * S, sz * 0.017 * S],
            [0.038 * S, 0.024 * S, sz * 0.014 * S]
        ];
        const whiskGeo = makeTaperedTube(whiskPts, [0.0028 * S, 0.0020 * S, 0.0012 * S], 8, 6);
        headOffset.add(makeMesh(`pendant_dragon_whisker_${hi}`, whiskGeo, matGold));
        whiskGeo.dispose();
    }

    // Two Sculpted Dragon Claws reaching toward the pearl & lower rim
    const clawArmPtsA = [
        [Math.cos(0.32 * Math.PI) * rCoil, L.discCenterY + Math.sin(0.32 * Math.PI) * rCoil, zFront + 0.006 * S],
        [Math.cos(0.28 * Math.PI) * (L.rHole + 0.024 * S), L.discCenterY + Math.sin(0.28 * Math.PI) * (L.rHole + 0.024 * S), zFront + 0.014 * S],
        [Math.cos(0.22 * Math.PI) * (L.rHole + 0.008 * S), L.discCenterY + Math.sin(0.22 * Math.PI) * (L.rHole + 0.008 * S), zFront + 0.012 * S]
    ];
    const clawArmAGeo = makeTaperedTube(clawArmPtsA, [0.009 * S, 0.007 * S, 0.005 * S], 8, 6);
    animGroup.add(makeMesh('pendant_dragon_foreleg', clawArmAGeo, matRelief));
    clawArmAGeo.dispose();

    const clawArmPtsB = [
        [Math.cos(-0.28 * Math.PI) * rCoil, L.discCenterY + Math.sin(-0.28 * Math.PI) * rCoil, zFront + 0.006 * S],
        [Math.cos(-0.34 * Math.PI) * (rCoil + 0.018 * S), L.discCenterY + Math.sin(-0.34 * Math.PI) * (rCoil + 0.018 * S), zFront + 0.011 * S]
    ];
    const clawArmBGeo = makeTaperedTube(clawArmPtsB, [0.009 * S, 0.006 * S], 6, 6);
    animGroup.add(makeMesh('pendant_dragon_hindleg', clawArmBGeo, matRelief));
    clawArmBGeo.dispose();

    // 4. Back-3/4 Polish (-Z Rear Relief Cloud Scrolls & Imperial Seal Medallion)
    const zBack = -L.discThick * 0.44;
    for (let i = 0; i < 3; i++) {
        const baseA = (i * 2 * Math.PI) / 3 + 0.35;
        const arcPts = [];
        for (let k = 0; k <= 6; k++) {
            const a = baseA + (k / 6) * 1.15;
            const rr = L.rDisc * (0.64 + 0.06 * Math.sin((k / 6) * Math.PI));
            arcPts.push([Math.cos(a) * rr, L.discCenterY + Math.sin(a) * rr, zBack - 0.005 * S]);
        }
        const arcGeo = makeTaperedTube(arcPts, [0.006 * S, 0.009 * S, 0.006 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`pendant_rear_cloud_${i + 1}`, arcGeo, matRelief));
        arcGeo.dispose();
    }

    const rearSealBackingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDisc * 0.30, 0], [L.rDisc * 0.30, 0.010 * S], [L.rDisc * 0.27, 0.012 * S], [0, 0.012 * S]
    ], 18));
    rearSealBackingGeo.rotateX(-Math.PI * 0.5);
    const rearSealBacking = makeMesh('pendant_rear_seal_plate', rearSealBackingGeo, matGold);
    rearSealBacking.position.set(0, L.discCenterY - L.rDisc * 0.66, -L.discThick * 0.5 - 0.001 * S);
    animGroup.add(rearSealBacking);
    rearSealBackingGeo.dispose();

    const sealDia = L.rDisc * 0.52;
    mountSurfaceDecal('pendant_rear_seal_decal', rearSealBacking, matRearSeal, [sealDia, sealDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Central Energy Core (`core_pivot` -> Faceted Dragon Spirit Pearl)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.discCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion.spinRpm || 18,
            spinAxis: 'y',
            bobAmpMeters: 0.006 * S,
            bobHz: 1.15
        }
    });
    const pearlGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rPearl, 1)));
    const pearlMesh = markNamedPart(makeMesh('pendant_dragon_pearl', pearlGeo, matPearl, false));
    pearlMesh.userData.allowFloat = true;
    corePivot.add(pearlMesh);
    pearlGeo.dispose();

    const pearlBandGeo = makeTaperedTube([
        [L.rPearl * 1.16, 0, 0], [0, 0, L.rPearl * 1.16], [-L.rPearl * 1.16, 0, 0], [0, 0, -L.rPearl * 1.16]
    ], 0.0038 * S, 16, 6, { closed: true });
    const pearlBand = makeMesh('pendant_pearl_equator_band', pearlBandGeo, matGold);
    pearlBand.userData.allowFloat = true;
    corePivot.add(pearlBand);
    pearlBandGeo.dispose();

    // 6. Top Gilded Ruyi Bail Crown & Braided Silk Suspension Loop
    const bailBaseY = L.discCenterY + L.rDisc + 0.012 * S;
    const bailArchPts = [
        [-0.032 * S, bailBaseY - 0.006 * S, 0],
        [-0.026 * S, bailBaseY + 0.022 * S, 0],
        [0, bailBaseY + 0.034 * S, 0],
        [0.026 * S, bailBaseY + 0.022 * S, 0],
        [0.032 * S, bailBaseY - 0.006 * S, 0]
    ];
    const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailArchPts, [0.009 * S, 0.011 * S, 0.012 * S, 0.011 * S, 0.009 * S], 14, 8));
    animGroup.add(markNamedPart(makeMesh('pendant_top_bail', bailGeo, matGold)));
    bailGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.014 * S, 12, 10);
    const topBead = makeMesh('pendant_top_jade_bead', beadGeo, matRelief);
    topBead.position.set(0, bailBaseY + 0.044 * S, 0);
    animGroup.add(topBead);
    beadGeo.dispose();

    const cordLoopPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        cordLoopPts.push([Math.cos(a) * 0.024 * S, bailBaseY + 0.072 * S + Math.sin(a) * 0.030 * S, 0]);
    }
    const cordLoopGeo = makeTaperedTube(cordLoopPts, L.rCord, 16, 8, { closed: true });
    animGroup.add(makeMesh('pendant_silk_loop', cordLoopGeo, matSilk));
    cordLoopGeo.dispose();

    // 7. Structure Knob 1: Asymmetric Side Chinese Mystic Knot & Skinned Silk Tassel
    if (hasSilkTassel) {
        const sideLoopGeo = makeTaperedTube([
            [L.rDisc - 0.004 * S, L.tasselAnchorY + 0.006 * S, 0],
            [L.tasselAnchorX + 0.006 * S, L.tasselAnchorY + 0.004 * S, 0],
            [L.tasselAnchorX, L.tasselAnchorY - 0.010 * S, 0]
        ], 0.0055 * S, 8, 6);
        animGroup.add(makeMesh('pendant_tassel_eyelet', sideLoopGeo, matGold));
        sideLoopGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.4));
        const knot = makeMesh('pendant_mystic_knot', knotGeo, matSilk);
        knot.position.set(L.tasselAnchorX, L.tasselAnchorY - 0.020 * S, 0);
        knot.rotation.z = Math.PI * 0.25;
        animGroup.add(knot);
        knotGeo.dispose();

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.014 * S, -0.016 * S], [0.010 * S, -0.020 * S], [0, -0.020 * S]
        ], 12));
        const bell = makeMesh('pendant_tassel_bell', bellGeo, matGold);
        bell.position.set(L.tasselAnchorX, L.tasselAnchorY - 0.032 * S, 0);
        animGroup.add(bell);
        bellGeo.dispose();

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [L.tasselAnchorX, L.tasselAnchorY - 0.048 * S, 0], {
            role: 'tassel_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] }
        });
        const tasselLen = Math.max(0.065 * S, L.tasselAnchorY - 0.076 * S);
        const tasselPts = [
            [0, 0, 0],
            [0.004 * S, -tasselLen * 0.35, 0.003 * S],
            [0.009 * S, -tasselLen * 0.72, 0.005 * S],
            [0.012 * S, -tasselLen, 0.006 * S]
        ];
        makeSkinnedTube('pendant_silk_tassel', tasselPts, [0.011 * S, 0.014 * S, 0.017 * S, 0.013 * S], matSilk, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 14, radialSeg: 10
        });
    }

    // 8. Structure Knob 2: Orbiting Gilded Cloud-Rune Aura Ring (`ring_1_pivot`)
    if (hasAuraRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.discCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.18, 0, 0.12] });
        const segAura = lodSeg(32, 20);
        const auraRingPts = [];
        const rMidRing = (L.rRingInner + L.rRingOuter) * 0.5;
        for (let i = 0; i <= segAura; i++) {
            const a = (i / segAura) * Math.PI * 2;
            auraRingPts.push([Math.cos(a) * rMidRing, 0, Math.sin(a) * rMidRing]);
        }
        const auraRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(auraRingPts, (L.rRingOuter - L.rRingInner) * 0.5, segAura, 8, { closed: true, profile: 'strap', aspect: 1.4 }));
        const auraRingMesh = markNamedPart(makeMesh('pendant_aura_ring', auraRingGeo, matAuraRing, false));
        auraRingMesh.userData.allowFloat = true;
        ringOffset.add(auraRingMesh);
        auraRingGeo.dispose();

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + 0.4;
            const orb = makeMesh(`pendant_aura_spark_${i + 1}`, orbGeo, matPearl, false);
            orb.position.set(Math.cos(a) * rMidRing, (rand() - 0.5) * 0.008 * S, Math.sin(a) * rMidRing);
            orb.userData.allowFloat = true;
            ringOffset.add(orb);
        }
        orbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.discCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pendant_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}