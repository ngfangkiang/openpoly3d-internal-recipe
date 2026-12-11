// Asset: japanese_shamisen_lute | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | RigClass: handheld_showcase | Shading: hybrid
// Unified vinyl_chibi Japanese traditional shamisen lute musical instrument.

export const meta = {
    id: 'japanese_shamisen_lute',
    name: 'Traditional Shamisen Lute',
    pack: 'feudal_japan',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional'],
    sceneTags: ['instrument', 'lute', 'shamisen', 'prop', 'feudal', 'japan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.52, max: 0.76, step: 0.04 },
        bodySize: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.26, step: 0.02 },
        hasNylonTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Shamisen', values: { rarity: 'rare', accentColor: '', neckLength: 0.64, bodySize: 0.22, hasNylonTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Kojiro Pocket Lute', values: { rarity: 'common', accentColor: '', neckLength: 0.52, bodySize: 0.18, hasNylonTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Giga-Shamisen', values: { rarity: 'epic', accentColor: '', neckLength: 0.76, bodySize: 0.26, hasNylonTassel: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Spirit-Glow Shamisen', values: { rarity: 'epic', accentColor: '#00E5FF', neckLength: 0.68, bodySize: 0.22, hasNylonTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Ronin Lute', values: { rarity: 'rare', accentColor: '#FF9E2C', neckLength: 0.60, bodySize: 0.24, hasNylonTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['feudal_warrior_ronin', 'samurai_katana_blade', 'folding_paper_fan', 'ceremonial_taiko_drum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.52, 0.76, 0.64);
    const bodySize = clamp(options.bodySize, 0.18, 0.26, 0.22);
    const hasNylonTassel = options.hasNylonTassel !== undefined ? Boolean(options.hasNylonTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, neckLength, bodySize, hasNylonTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // Traditional lacquer ware, natural wood, and gold/ivory parchment colors
    const PALETTES = {
        common: { wood: '#6E4726', skin: '#FFF6E5', trim: '#3A414A', cord: '#C93B4B', glow: '#FF9E2C' },
        rare: { wood: '#3A1E12', skin: '#EEF5FB', trim: '#D4A24C', cord: '#FF3B6B', glow: '#FF3B6B' },
        epic: { wood: '#121212', skin: '#EEF5FB', trim: '#D4A24C', cord: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        neckH: neckLength * S,
        neckW: 0.038 * S,
        neckD: 0.032 * S,
        bodyW: bodySize * S,
        bodyH: bodySize * 1.12 * S,
        bodyD: 0.088 * S,
        pegSize: 0.046 * S,
        gripLen: 0.22 * S,
        gripR: 0.024 * S
    });

    // Material definitions following the 5-Tier PBR Roughness Ladder
    const matWood = makeMat('mat_shami_wood', 'wood_natural', { color: pal.wood, roughness: 0.28, metalness: 0.04 });
    const matSkin = makeMat('mat_shami_skin', 'organic_skin', { color: pal.skin, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matTrim = makeMat('mat_shami_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matString = makeMat('mat_shami_string', 'secondary_trim', { color: '#E2C285', roughness: 0.40, metalness: 0.10 });
    const matCord = makeMat('mat_shami_cord', 'cloth_accent', { color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    
    // Core glowing talisman or crest in epic tier
    const matGem = makeMat('mat_shami_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shami_wood) matByName.mat_shami_wood.color.set(p.wood);
        if (matByName.mat_shami_skin) matByName.mat_shami_skin.color.set(p.skin);
        if (matByName.mat_shami_trim) matByName.mat_shami_trim.color.set(p.trim);
        if (matByName.mat_shami_cord) matByName.mat_shami_cord.color.set(p.cord);
        if (matByName.mat_shami_gem) {
            matByName.mat_shami_gem.color.set(g);
            setDayEmissive(matByName.mat_shami_gem, g, 0.2);
            setNightEmissive(matByName.mat_shami_gem, g, 1.5);
        }
    });

    // 1. Grip / Lower end (grip is positioned at [0,0,0] as required by grip-center alignment)
    const gripRes = buildSculptedWeaponGrip({ grip: matWood, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'ribbed_wood'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Main resonator body (doubles as our weapon "crossguard/receiver" structure)
    const bodyY = gripRes.topY + 0.08 * S;
    const bodyOffset = makeOffsetGroup(animGroup, 'shamisen_body_group', { rot: [0, 0, 0], pos: [0, bodyY, 0] });
    
    // Rounded rectangular box for the drum resonator
    const drumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.04 * S, 4, 2.5), 0.12);
    const drumMesh = markNamedPart(makeMesh('shamisen_drum', drumGeo, matWood));
    bodyOffset.add(drumMesh);
    drumGeo.dispose();

    // Conformal leather skin sheets (front & back drum skins)
    const skinThickness = 0.008 * S;
    const faceSkinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016 * S, L.bodyH - 0.016 * S, skinThickness, 0.035 * S, 3, 2.25), 0.08);
    
    const frontSkin = makeMesh('shamisen_skin_front', faceSkinGeo, matSkin);
    frontSkin.position.set(0, 0, L.bodyD * 0.5 + skinThickness * 0.2);
    bodyOffset.add(frontSkin);

    const backSkin = makeMesh('shamisen_skin_back', faceSkinGeo, matSkin);
    backSkin.position.set(0, 0, -L.bodyD * 0.5 - skinThickness * 0.2);
    bodyOffset.add(backSkin);
    faceSkinGeo.dispose();

    // Wooden bridge (Kamigoma) on the front skin
    const bridgeGeo = makeRoundedBox(L.bodyW * 0.26, 0.012 * S, 0.014 * S, 0.003 * S, 2);
    const bridge = makeMesh('shamisen_bridge', bridgeGeo, matTrim);
    bridge.position.set(0, -L.bodyH * 0.3, L.bodyD * 0.5 + skinThickness);
    bodyOffset.add(bridge);
    bridgeGeo.dispose();

    // 3. Neck (Sao) extending upwards
    const neckStartY = bodyY + L.bodyH * 0.5;
    const neckOffset = makeOffsetGroup(animGroup, 'shamisen_neck_group', { rot: [0, 0, 0], pos: [0, neckStartY + L.neckH * 0.5, 0] });
    
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW, L.neckH, L.neckD, 0.006 * S, 2, 2.2), 0.08);
    const neckMesh = markNamedPart(makeMesh('shamisen_neck', neckGeo, matWood));
    neckOffset.add(neckMesh);
    neckGeo.dispose();

    // 4. Headstock (Tenjin) with curved silhouette & tuning pegs (Itomaki)
    const headY = neckStartY + L.neckH;
    const headOffset = makeOffsetGroup(animGroup, 'shamisen_headstock_group', { rot: [0, 0, 0], pos: [0, headY + 0.08 * S, 0] });

    const headW = L.neckW * 1.6;
    const headH = 0.16 * S;
    const headD = L.neckD * 1.35;
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(headW, headH, headD, 0.014 * S, 3, 2.5), 0.12);
    const headstock = markNamedPart(makeMesh('shamisen_headstock', headGeo, matWood));
    headOffset.add(headstock);
    headGeo.dispose();

    // Tuning pegs (3 pegs total)
    const pegShaftGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.046 * S], [0, 0.046 * S]]);
    const pegHeadGeo = makeRoundedBox(0.012 * S, L.pegSize, 0.024 * S, 0.004 * S, 2);

    const pegPositions = [
        { pos: [-headW * 0.48, headH * 0.25, 0], rot: [0, 0, Math.PI * 0.5] },  // Left High
        { pos: [headW * 0.48, 0, 0], rot: [0, 0, -Math.PI * 0.5] },            // Right Mid
        { pos: [-headW * 0.48, -headH * 0.25, 0], rot: [0, 0, Math.PI * 0.5] }  // Left Low
    ];

    pegPositions.forEach((cfg, idx) => {
        const pegPivot = makeOffsetGroup(headOffset, `peg_${idx}_pivot`, { rot: cfg.rot, pos: cfg.pos });
        const shaft = makeMesh(`peg_shaft_${idx}`, pegShaftGeo, matTrim);
        const head = makeMesh(`peg_head_${idx}`, pegHeadGeo, matTrim);
        head.position.set(0, 0.046 * S, 0);
        pegPivot.add(shaft);
        pegPivot.add(head);
    });
    pegShaftGeo.dispose();
    pegHeadGeo.dispose();

    // 5. Strings & Neo (traditional string tailpiece)
    const neoGeo = makeRoundedBox(L.neckW * 1.4, 0.042 * S, 0.028 * S, 0.006 * S, 2);
    const neo = makeMesh('shamisen_neo', neoGeo, matCord);
    neo.position.set(0, -L.bodyH * 0.46, L.bodyD * 0.5 + skinThickness * 2);
    bodyOffset.add(neo);
    neoGeo.dispose();

    // Three silk strings extending from the headstock down to the tailpiece (Neo)
    const stringW = 0.003 * S;
    const stringLength = (headY + 0.08 * S) - (bodyY - L.bodyH * 0.4);
    const stringGeo = makeRoundedBox(stringW, stringLength, stringW, 0.001 * S, 2);

    const stringOffsets = [-L.neckW * 0.26, 0, L.neckW * 0.26];
    stringOffsets.forEach((offsetX, idx) => {
        const strMesh = makeMesh(`string_${idx}`, stringGeo, matString);
        strMesh.position.set(offsetX, bodyY + (stringLength * 0.5) - L.bodyH * 0.42, L.bodyD * 0.52 + skinThickness * 2.5);
        animGroup.add(strMesh);
    });
    stringGeo.dispose();

    // 6. Asymmetrical Japanese traditional artwork / Decal (Wadang motif) on the body
    const crestMat = makeCanvasDecal('mat_shami_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: 'transparent',
            primaryColor: pal.trim,
            accentColor: glowHex,
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.40, transparent: true });

    mountSurfaceDecal('drum_art_decal', drumMesh, crestMat, [L.bodyW * 0.65, L.bodyH * 0.65], {
        face: '+z',
        surfaceOffset: L.bodyD * 0.5 + skinThickness * 1.2,
        parent: bodyOffset
    });

    // 7. Skinned Decorative Tassel (Hanging from the tuning pegs / neck connection)
    if (hasNylonTassel) {
        const tasselJoint = makeOffsetGroup(headOffset, 'tassel_attach_point', { rot: [0, 0, 0], pos: [-headW * 0.5, -headH * 0.35, 0] });
        
        const tasselRingGeo = new THREE.TorusGeometry(0.012 * S, 0.003 * S, 6, 12);
        const tasselRing = makeMesh('tassel_coupling_ring', tasselRingGeo, matTrim);
        tasselJoint.add(tasselRing);
        tasselRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', tasselJoint, [0, -0.008 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));

        const tassel = makeSkinnedTube('shamisen_tassel', [
            [0, 0, 0], [-0.006 * S, -0.05 * S, -0.004 * S], [-0.012 * S, -0.11 * S, -0.008 * S]
        ], [0.012 * S, 0.016 * S, 0.006 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
        });

        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Traditional ivory/wood Bachi (Plectrum) mounted in its rest bracket on the body side as asymmetric secondary detail
    const bachiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.04 * S], [0.012 * S, -0.04 * S], [0.035 * S, 0.04 * S], [-0.035 * S, 0.04 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }), 0.08);
    
    const bachi = makeMesh('shamisen_bachi', bachiGeo, matSkin);
    bachi.position.set(L.bodyW * 0.46, L.bodyH * 0.12, 0);
    bachi.rotation.set(0, 0, -Math.PI * 0.15);
    bodyOffset.add(bachi);
    bachiGeo.dispose();

    // Sockets, Colliders, and Rig Configuration
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.gripLen * 0.42, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headY + 0.15 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_instrument_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}