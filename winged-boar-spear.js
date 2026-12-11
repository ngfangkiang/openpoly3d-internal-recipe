// Asset: winged_boar_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi winged boar spear with forged cross-lugs, leaf blade, langets, and skinned hunting tassel.
export const meta = {
    id: 'winged_boar_spear',
    name: 'Winged Boar Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'hunting_spear', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'boar_spear', 'polearm', 'hunting', 'medieval', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.18, min: 0.96, max: 1.42, step: 0.08 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        hasHuntingTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Boar Spear', values: { rarity: 'epic', accentColor: '', shaftLength: 1.18, wingSpan: 0.34, hasHuntingTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Woodsmen Short Spear', values: { rarity: 'common', accentColor: '', shaftLength: 0.96, wingSpan: 0.24, hasHuntingTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Hunt Pike', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.42, wingSpan: 0.44, hasHuntingTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Rune Boar Spear', values: { rarity: 'legendary', accentColor: '#FF9E2C', shaftLength: 1.24, wingSpan: 0.36, hasHuntingTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad-Wing Halberd Spear', values: { rarity: 'rare', accentColor: '#00E5FF', shaftLength: 1.08, wingSpan: 0.42, hasHuntingTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'boar_hide_buckler', 'hunting_horn_charm', 'stylized_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        wrapRibbonOnSurface, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.96, 1.42, 1.18);
    const wingSpan = clamp(options.wingSpan, 0.24, 0.44, 0.34);
    const hasHuntingTassel = options.hasHuntingTassel !== undefined ? Boolean(options.hasHuntingTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, wingSpan, hasHuntingTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#B2BEC9', brass: '#9E8254', iron: '#3A414A', wood: '#8C5F39', leather: '#4F3420', tassel: '#3B8C5A', tusk: '#EDE3CC', glow: '#66CC8A' },
        rare: { blade: '#C6D3DF', brass: '#B69A64', iron: '#333B46', wood: '#7D512D', leather: '#472D1C', tassel: '#2F6FD6', tusk: '#F2E8D2', glow: '#00E5FF' },
        epic: { blade: '#D2DCE6', brass: '#D4A24C', iron: '#2F353F', wood: '#9C6B3F', leather: '#5A3A22', tassel: '#C93B4B', tusk: '#F5EBD6', glow: '#FF9E2C' },
        legendary: { blade: '#E2E9F0', brass: '#E3B45A', iron: '#282D36', wood: '#6E4726', leather: '#4D2B1B', tassel: '#B8283A', tusk: '#FFF6E5', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLenScaled = shaftLength * S;
    const gripSpan = 0.24 * S;
    const lowerShaftLen = shaftLenScaled * 0.56;
    const upperShaftLen = shaftLenScaled * 0.44;

    const L = strictLayout({
        S,
        shaftLen: shaftLenScaled,
        rShaft: 0.024 * S,
        rGrip: 0.028 * S,
        gripLen: gripSpan,
        offhandY: -Math.min(0.36 * S, lowerShaftLen * 0.62),
        yShaftBot: -lowerShaftLen,
        yShaftTop: upperShaftLen,
        buttLen: 0.17 * S,
        rButt: 0.036 * S,
        socketLen: 0.14 * S,
        rSocketBase: 0.033 * S,
        rSocketTop: 0.042 * S,
        wingSpanW: wingSpan * S,
        wingThickX: 0.056 * S,
        lugW: 0.072 * S,
        lugH: 0.105 * S,
        lugD: 0.098 * S,
        bladeLen: 0.46 * S,
        bladeWBase: 0.105 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.048 * S,
        hasHuntingTassel
    });

    const matBlade = makeMat('mat_spear_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_spear_brass', 'metal_hardware', { color: pal.brass, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_spear_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80 });
    const matWood = makeMat('mat_spear_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_spear_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_spear_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTusk = makeMat('mat_spear_tusk', 'organic_skin', { color: pal.tusk, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone' });
    const matGem = makeMat('mat_spear_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spear_blade) matByName.mat_spear_blade.color.set(p.blade);
        if (matByName.mat_spear_brass) matByName.mat_spear_brass.color.set(p.brass);
        if (matByName.mat_spear_iron) matByName.mat_spear_iron.color.set(p.iron);
        if (matByName.mat_spear_wood) matByName.mat_spear_wood.color.set(p.wood);
        if (matByName.mat_spear_leather) matByName.mat_spear_leather.color.set(p.leather);
        if (matByName.mat_spear_tassel) matByName.mat_spear_tassel.color.set(p.tassel);
        if (matByName.mat_spear_tusk) matByName.mat_spear_tusk.color.set(p.tusk);
        if (matByName.mat_spear_gem) {
            matByName.mat_spear_gem.color.set(g);
            setDayEmissive(matByName.mat_spear_gem, g, 0.30);
            setNightEmissive(matByName.mat_spear_gem, g, 1.45);
        }
    });

    // 1. Sculpted Ashwood Haft (watertight lathe with subtle hand swells)
    const shaftGeo = makeLatheProfile([
        [0, L.yShaftBot - 0.015 * S],
        [L.rShaft * 0.92, L.yShaftBot],
        [L.rShaft * 1.02, L.offhandY],
        [L.rShaft * 0.96, L.offhandY * 0.45],
        [L.rShaft * 1.04, 0],
        [L.rShaft * 0.98, L.yShaftTop * 0.55],
        [L.rShaft * 1.12, L.yShaftTop + 0.02 * S],
        [0, L.yShaftTop + 0.03 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('spear_wood_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // 2. Primary Ergonomic Grip at [0, 0, 0] + Offhand Leather Wrap
    const mainGrip = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'spear_main_grip'
    });
    animGroup.add(markNamedPart(mainGrip.group));

    const offWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.03, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 6, samples: 44, thickness: 0.008 * S, width: 0.026 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_offhand_wrap', offWrapGeo, matLeather)));
    offWrapGeo.dispose();

    for (const [idx, yBolster] of [L.offhandY - 0.102 * S, L.offhandY + 0.102 * S].entries()) {
        const bGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rShaft * 1.24, -0.014 * S],
            [L.rShaft * 1.38, 0], [L.rShaft * 1.24, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const bolster = makeMesh(`offhand_bolster_${idx + 1}`, bGeo, matBrass);
        bolster.position.set(0, yBolster, 0);
        animGroup.add(bolster);
        bGeo.dispose();
    }

    // 3. Heavy Counterweight Butt-Cap & Spiked Ferrule
    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yShaftBot - L.buttLen],
        [L.rButt * 0.28, L.yShaftBot - L.buttLen * 0.65],
        [L.rButt * 1.08, L.yShaftBot - L.buttLen * 0.36],
        [L.rButt * 0.88, L.yShaftBot - L.buttLen * 0.12],
        [L.rButt * 1.05, L.yShaftBot + 0.025 * S],
        [L.rShaft * 1.18, L.yShaftBot + 0.055 * S],
        [0, L.yShaftBot + 0.065 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('spear_butt_ferrule', buttGeo, matIron)));
    buttGeo.dispose();

    const buttCollarGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rButt * 1.18, -0.014 * S],
        [L.rButt * 1.26, 0], [L.rButt * 1.18, 0.014 * S], [0, 0.018 * S]
    ], 12);
    const buttCollar = makeMesh('spear_butt_collar', buttCollarGeo, matBrass);
    buttCollar.position.set(0, L.yShaftBot - L.buttLen * 0.36, 0);
    animGroup.add(buttCollar);
    buttCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const riv = makeMesh(`butt_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rButt * 1.06, L.yShaftBot + 0.015 * S, Math.sin(ang) * L.rButt * 1.06);
        animGroup.add(riv);
    }

    // 4. Forged Socket Collar & Twin Side Langets with Domed Rivets
    const socketBaseY = L.yShaftTop - 0.02 * S;
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, socketBaseY - 0.015 * S],
        [L.rSocketBase, socketBaseY],
        [L.rSocketBase * 1.18, socketBaseY + L.socketLen * 0.25],
        [L.rSocketTop * 0.94, socketBaseY + L.socketLen * 0.65],
        [L.rSocketTop * 1.12, socketBaseY + L.socketLen],
        [0, socketBaseY + L.socketLen + 0.015 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('spear_socket_collar', socketGeo, matIron)));
    socketGeo.dispose();

    const collarRingGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rSocketBase * 1.28, -0.012 * S],
        [L.rSocketBase * 1.38, 0], [L.rSocketBase * 1.28, 0.012 * S], [0, 0.016 * S]
    ], 12);
    const socketBand = makeMesh('spear_socket_band', collarRingGeo, matBrass);
    socketBand.position.set(0, socketBaseY + 0.016 * S, 0);
    animGroup.add(socketBand);
    collarRingGeo.dispose();

    const langetLen = 0.22 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, langetLen, 0.016 * S, 0.005 * S, 2, 2.4), 0.10);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const langet = markNamedPart(makeMesh(`spear_langet_${tag}`, langetGeo, matIron));
        langet.position.set(0, socketBaseY - langetLen * 0.44, sz * (L.rShaft + 0.004 * S));
        animGroup.add(langet);
        for (let r = 0; r < 3; r++) {
            const lRiv = makeMesh(`langet_rivet_${tag}_${r + 1}`, rivetGeo, matBrass);
            lRiv.position.set(0, socketBaseY - (0.045 + r * 0.068) * S, sz * (L.rShaft + 0.012 * S));
            animGroup.add(lRiv);
        }
    }
    langetGeo.dispose();

    // 5. Heavy Lug Housing & Iconic Forged Boar-Stopper Wings (along +Z / -Z)
    const lugY = socketBaseY + L.socketLen + 0.032 * S;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lugW, L.lugH, L.lugD, 0.014 * S, 2, 2.5), 0.14);
    const lugHousing = markNamedPart(makeMesh('boar_lug_housing', lugGeo, matIron));
    lugHousing.position.set(0, lugY, 0);
    animGroup.add(lugHousing);
    lugGeo.dispose();

    const hw = L.wingSpanW * 0.5;
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.038 * S],
        [-hw * 0.88, -0.014 * S],
        [-hw * 0.48, -0.034 * S],
        [0, -0.042 * S],
        [hw * 0.48, -0.034 * S],
        [hw * 0.88, -0.014 * S],
        [hw, 0.038 * S],
        [hw * 0.78, 0.062 * S],
        [hw * 0.42, 0.034 * S],
        [0, 0.048 * S],
        [-hw * 0.42, 0.034 * S],
        [-hw * 0.78, 0.062 * S]
    ], L.wingThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.16);
    const wingsMesh = markNamedPart(makeMesh('boar_cross_wings', wingGeo, matBrass));
    wingsMesh.position.set(0, lugY, 0);
    animGroup.add(wingsMesh);
    wingGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingThickX * 0.82, 0.052 * S, 0.044 * S, 0.011 * S, 2, 2.4), 0.12);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingThickX * 1.12, 0.034 * S, 0.048 * S, 0.008 * S, 2, 2.4), 0.10);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`wing_tip_cap_${tag}`, capGeo, matIron);
        cap.position.set(0, lugY + 0.034 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);

        const brk = makeMesh(`wing_collar_bracket_${tag}`, bracketGeo, matIron);
        brk.position.set(0, lugY, sz * (L.lugD * 0.56));
        animGroup.add(brk);

        for (const sx of [-1, 1]) {
            const wRiv = makeMesh(`wing_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matBlade);
            wRiv.position.set(sx * (L.wingThickX * 0.50), lugY + 0.006 * S, sz * (hw * 0.62));
            animGroup.add(wRiv);
        }
    }
    capGeo.dispose();
    bracketGeo.dispose();

    // 6. Embossed Boar-Crest Medallion Decals on Lug Housing (+X / -X faces)
    const crestMat = makeCanvasDecal('mat_boar_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.tusk;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.62);
        ctx2d.quadraticCurveTo(w * 0.18, h * 0.34, w * 0.38, h * 0.26);
        ctx2d.quadraticCurveTo(w * 0.32, h * 0.46, w * 0.38, h * 0.58);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.76, h * 0.62);
        ctx2d.quadraticCurveTo(w * 0.82, h * 0.34, w * 0.62, h * 0.26);
        ctx2d.quadraticCurveTo(w * 0.68, h * 0.46, w * 0.62, h * 0.58);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.62, h * 0.54);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.lineTo(w * 0.38, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });

    mountSurfaceDecal('boar_crest_l', lugHousing, crestMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('boar_crest_r', lugHousing, crestMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 7. Energy Core Pivot (Hearthstone Gem seated in top collar bezel)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, lugY + L.lugH * 0.52, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('spear_hearth_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 8. Broad Leaf-Shaped Faceted Boar-Spear Blade + Midrib Bolster
    const bladeBaseY = lugY + L.lugH * 0.44;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matIron, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore || rarity === 'epic' || rarity === 'legendary',
        name: 'boar_leaf_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const midribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, 0], [0.044 * S, 0], [0.024 * S, 0.14 * S], [0, 0.19 * S], [-0.024 * S, 0.14 * S]
    ], L.bladeThickX * 1.18, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const midrib = markNamedPart(makeMesh('spear_blade_bolster', midribGeo, matBrass));
    midrib.position.set(0, bladeBaseY - 0.012 * S, 0);
    animGroup.add(midrib);
    midribGeo.dispose();

    // 9. Structure Knob: Skinned Hunting Tassel & Curved Boar-Tusk Trophy Charms
    if (L.hasHuntingTassel) {
        const lashGeo = wrapRibbonOnSurface(L.rSocketBase * 1.18, socketBaseY + 0.024 * S, socketBaseY + 0.095 * S, {
            turns: 4, samples: 36, thickness: 0.007 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh('tusk_trophy_lashing', lashGeo, matLeather)));
        lashGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const tuskGeo = makeTaperedTube([
                [sx * 0.026 * S, socketBaseY + 0.068 * S, 0.018 * S],
                [sx * 0.062 * S, socketBaseY + 0.024 * S, 0.036 * S],
                [sx * 0.074 * S, socketBaseY - 0.032 * S, 0.014 * S],
                [sx * 0.048 * S, socketBaseY - 0.072 * S, -0.012 * S]
            ], [0.015 * S, 0.013 * S, 0.009 * S, 0.003 * S], 14, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`boar_tusk_charm_${tag}`, tuskGeo, matTusk)));
            tuskGeo.dispose();
        }

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('hunting_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(0, lugY - L.lugH * 0.44, -L.lugD * 0.56);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, lugY - L.lugH * 0.52, -L.lugD * 0.58], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('hunting_tassel_ribbon', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, -0.018 * S],
            [0.012 * S, -0.142 * S, -0.028 * S]
        ], [0.016 * S, 0.026 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    // 10. Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}