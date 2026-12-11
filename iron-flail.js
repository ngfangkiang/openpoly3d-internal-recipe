// Asset: iron_flail | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Articulated forged-iron morningstar flail with interlocked oval chain, bolster crest & optional knuckle guard

export const meta = {
    id: 'iron_flail',
    name: 'Iron Flail',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'articulated_chain', 'spiked_morningstar'],
    sceneTags: ['weapon', 'flail', 'morningstar', 'iron', 'medieval', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'blackened_steel', 'gilded_crusader'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.74, step: 0.07 },
        chainLinks: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasKnuckleGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Flail', values: { finish: 'forged_iron', accentColor: '', haftLength: 0.58, chainLinks: 4, hasKnuckleGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raider Short Flail', values: { finish: 'blackened_steel', accentColor: '', haftLength: 0.46, chainLinks: 3, hasKnuckleGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Crusader Heavy Flail', values: { finish: 'gilded_crusader', accentColor: '', haftLength: 0.74, chainLinks: 5, hasKnuckleGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Forge Flail', values: { finish: 'blackened_steel', accentColor: '#FF6B1A', haftLength: 0.62, chainLinks: 4, hasKnuckleGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare-Knuckle Morningstar', values: { finish: 'forged_iron', accentColor: '#D4A24C', haftLength: 0.52, chainLinks: 5, hasKnuckleGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_heater_shield', 'dwarf_forge_hammer', 'medieval_knight_helm', 'dungeon_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'blackened_steel', 'gilded_crusader'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.46, 0.74, 0.58);
    const chainLinks = clampInt(options.chainLinks, 3, 5, 4);
    const hasKnuckleGuard = options.hasKnuckleGuard !== undefined ? Boolean(options.hasKnuckleGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, haftLength, chainLinks, hasKnuckleGuard, nightMode, scale: S });

    const rarityMap = { forged_iron: 'rare', blackened_steel: 'epic', gilded_crusader: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] });

    const PALETTES = {
        forged_iron: { iron: '#434B56', steel: '#B8C4D0', brass: '#C89B4B', wood: '#7A502C', grip: '#4A2F1D', cloth: '#B23A48', glow: '#FF8A2B' },
        blackened_steel: { iron: '#2A3038', steel: '#8A96A6', brass: '#7E8896', wood: '#4D3626', grip: '#2C2224', cloth: '#6D3B8E', glow: '#FF6B1A' },
        gilded_crusader: { iron: '#4A5462', steel: '#D8E2EC', brass: '#DFAC4E', wood: '#8B5A32', grip: '#5C3822', cloth: '#C93B4B', glow: '#FFB833' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.24 * S;
    const rGrip = 0.024 * S;
    const haftLen = haftLength * S;
    const linkHalfH = 0.036 * S;
    const linkHalfW = 0.020 * S;
    const rLink = 0.0085 * S;
    const linkStep = 2 * linkHalfH - 0.014 * S;
    const link0Y = -(linkHalfH - rLink - 0.004 * S);
    const lastLinkBotY = link0Y - (chainLinks - 1) * linkStep - linkHalfH;
    const rHead = 0.105 * S;
    const ballCenterY = -(0.026 * S + rHead);

    const L = strictLayout({
        S, gripLen, rGrip, haftLen,
        rHaftBase: 0.025 * S, rHaftTop: 0.034 * S,
        bolsterW: 0.118 * S, bolsterH: 0.072 * S, bolsterThickX: 0.072 * S,
        linkHalfH, linkHalfW, rLink, linkStep, link0Y, lastLinkBotY,
        rPin: 0.009 * S, rHead, ballCenterY,
        spikeLen: 0.056 * S, rSpikeBase: 0.021 * S
    });

    const matIron = makeMat('mat_flail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_flail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_flail_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_flail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_flail_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_flail_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_flail_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flail_iron) matByName.mat_flail_iron.color.set(p.iron);
        if (matByName.mat_flail_steel) matByName.mat_flail_steel.color.set(p.steel);
        if (matByName.mat_flail_brass) matByName.mat_flail_brass.color.set(p.brass);
        if (matByName.mat_flail_wood) matByName.mat_flail_wood.color.set(p.wood);
        if (matByName.mat_flail_grip) matByName.mat_flail_grip.color.set(p.grip);
        if (matByName.mat_flail_cloth) matByName.mat_flail_cloth.color.set(p.cloth);
        if (matByName.mat_flail_ember) {
            matByName.mat_flail_ember.color.set(g);
            setDayEmissive(matByName.mat_flail_ember, g, 0.28);
            setNightEmissive(matByName.mat_flail_ember, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterY = gripRes.topY + 0.022 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX, L.bolsterH, L.bolsterW, 0.015 * S, 2, 2.5));
    const bolsterMesh = markNamedPart(makeMesh('flail_bolster_collar', bolsterGeo, matIron));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHaftBase * 1.65, 0], [L.rHaftBase * 1.95, 0.012 * S],
        [L.rHaftBase * 1.85, 0.026 * S], [L.rHaftBase * 1.35, 0.036 * S], [0, 0.036 * S]
    ], 12), 0.12);
    const lowerFlange = makeMesh('flail_bolster_flange_top', flangeGeo, matBrass);
    lowerFlange.position.set(0, bolsterY + L.bolsterH * 0.42, 0);
    animGroup.add(lowerFlange);
    flangeGeo.dispose();

    const crestMat = makeCanvasDecal('mat_flail_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.steel;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35, clipCircle: true });
    mountSurfaceDecal('flail_crest_l', bolsterMesh, crestMat, [0.056 * S, 0.056 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('flail_crest_r', bolsterMesh, crestMat, [0.056 * S, 0.056 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY, L.bolsterW * 0.50], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.008 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
    ], 8), 0.12);
    const bezelMesh = makeMesh('flail_core_bezel', bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, 0, -0.004 * S);
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.16);
    const coreGem = makeMesh('flail_core_gem', coreGemGeo, matEmber, false);
    coreGem.position.set(0, 0, 0.010 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const haftStartY = bolsterY + L.bolsterH * 0.35;
    const haftTopY = haftStartY + L.haftLen;
    const haftGeo = makeLatheProfile([
        [0, 0],
        [L.rHaftBase, 0],
        [L.rHaftBase * 0.96, L.haftLen * 0.25],
        [L.rHaftBase * 1.08, L.haftLen * 0.55],
        [L.rHaftTop * 0.96, L.haftLen * 0.82],
        [L.rHaftTop * 1.12, L.haftLen],
        [0, L.haftLen]
    ], 12);
    const haftMesh = markNamedPart(makeMesh('flail_wood_haft', haftGeo, matWood));
    haftMesh.position.set(0, haftStartY, 0);
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHaftTop * 1.18, 0], [L.rHaftTop * 1.24, 0.012 * S],
        [L.rHaftTop * 1.24, 0.036 * S], [L.rHaftTop * 1.18, 0.048 * S], [0, 0.048 * S]
    ], 12), 0.12);
    for (const [idx, frac] of [0.34, 0.70].entries()) {
        const band = makeMesh(`flail_haft_band_${idx + 1}`, bandGeo, idx === 0 ? matIron : matBrass);
        band.position.set(0, haftStartY + L.haftLen * frac, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const splintLen = L.haftLen * 0.56;
    const splintGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, splintLen, 0.014 * S, 0.004 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const splint = makeMesh(`flail_haft_splint_${sz > 0 ? 'f' : 'b'}`, splintGeo, matSteel);
        splint.position.set(0, haftStartY + L.haftLen * 0.58, sz * (L.rHaftTop * 0.94));
        animGroup.add(splint);
        for (const [rIdx, rOff] of [-0.34, 0.0, 0.34].entries()) {
            const riv = makeMesh(`flail_splint_rivet_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matBrass);
            riv.position.set(0, haftStartY + L.haftLen * 0.58 + splintLen * rOff, sz * (L.rHaftTop * 1.14));
            animGroup.add(riv);
        }
    }
    splintGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.025 * S], [L.rHaftTop * 1.26, -0.025 * S], [L.rHaftTop * 1.44, 0.008 * S],
        [L.rHaftTop * 1.38, 0.038 * S], [L.rHaftTop * 1.05, 0.056 * S], [0, 0.056 * S]
    ], 12), 0.14);
    const crownCap = markNamedPart(makeMesh('flail_crown_cap', crownCapGeo, matIron));
    crownCap.position.set(0, haftTopY, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const clevisPinY = haftTopY + 0.082 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.044 * S, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`flail_clevis_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
        cheek.position.set(sx * 0.026 * S, haftTopY + 0.068 * S, 0);
        animGroup.add(cheek);
        const capRiv = makeMesh(`flail_clevis_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        capRiv.position.set(sx * 0.038 * S, clevisPinY, 0);
        animGroup.add(capRiv);
    }
    cheekGeo.dispose();

    const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S], [L.rPin * 1.35, -0.042 * S], [L.rPin * 1.35, -0.032 * S],
        [L.rPin, -0.032 * S], [L.rPin, 0.032 * S], [L.rPin * 1.35, 0.032 * S],
        [L.rPin * 1.35, 0.042 * S], [0, 0.042 * S]
    ], 10), 0.12);
    const clevisPin = markNamedPart(makeMesh('flail_clevis_pin', pinGeo, matSteel));
    clevisPin.rotation.z = -Math.PI * 0.5;
    clevisPin.position.set(0, clevisPinY, 0);
    animGroup.add(clevisPin);
    pinGeo.dispose();

    const chainPivot = markNamedPart(mountPivotAtLocal('chain_pivot', animGroup, [0, clevisPinY, 0], {
        role: 'pendulum_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-75, 75], z: [-75, 75] }
    }));
    const chainOffset = makeOffsetGroup(chainPivot, 'chain_offset', { rot: [-0.68, 0, 0.12] });

    const linkPts = [];
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        linkPts.push([0, Math.sin(a) * L.linkHalfH, Math.cos(a) * L.linkHalfW]);
    }
    const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube(linkPts, L.rLink, 18, 8, { closed: true, profile: 'round' }), 0.12);
    for (let i = 0; i < chainLinks; i++) {
        const link = makeMesh(`flail_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matIron : matSteel);
        link.position.set(0, L.link0Y - i * L.linkStep, 0);
        if (i % 2 === 1) link.rotation.y = Math.PI * 0.5;
        chainOffset.add(link);
    }

    const flailHeadPivot = markNamedPart(mountPivotAtLocal('flail_head_pivot', chainOffset, [0, L.lastLinkBotY, 0], {
        role: 'flail_head', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-45, 45], y: [-180, 180], z: [-45, 45] }
    }));

    const bailMesh = makeMesh('flail_head_bail', linkGeo, matBrass);
    bailMesh.position.set(0, -(L.linkHalfH - 0.014 * S), 0);
    if (chainLinks % 2 === 1) bailMesh.rotation.y = Math.PI * 0.5;
    flailHeadPivot.add(bailMesh);
    linkGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, -0.014 * S], [0.052 * S, -0.034 * S], [0, -0.034 * S]
    ], 10), 0.12);
    const bossMesh = makeMesh('flail_head_collar_boss', bossGeo, matBrass);
    bossMesh.position.set(0, -0.014 * S, 0);
    flailHeadPivot.add(bossMesh);
    bossGeo.dispose();

    const ballGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rHead, { wSeg: 16, hSeg: 12, amp: 0.035, freq: 3.2, seed: 42 }), 0.14);
    const ballMesh = markNamedPart(makeMesh('flail_iron_ball', ballGeo, matIron));
    ballMesh.position.set(0, L.ballCenterY, 0);
    flailHeadPivot.add(ballMesh);
    ballGeo.dispose();

    const bandPts = [];
    const rBand = L.rHead * 1.035;
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        bandPts.push([Math.cos(a) * rBand, 0, Math.sin(a) * rBand]);
    }
    const eqBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.013 * S, 24, 6, { closed: true, profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), 0.12);
    const eqBand = makeMesh('flail_ball_band_eq', eqBandGeo, matBrass);
    eqBand.position.set(0, L.ballCenterY, 0);
    flailHeadPivot.add(eqBand);

    const merBand = makeMesh('flail_ball_band_mer', eqBandGeo, matIron);
    merBand.position.set(0, L.ballCenterY, 0);
    merBand.rotation.z = Math.PI * 0.5;
    flailHeadPivot.add(merBand);
    eqBandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rSpikeBase * 1.18, -0.014 * S],
        [L.rSpikeBase * 1.18, 0.008 * S],
        [L.rSpikeBase * 0.88, 0.012 * S],
        [L.rSpikeBase * 0.36, L.spikeLen * 0.72],
        [0.004 * S, L.spikeLen],
        [0, L.spikeLen + 0.003 * S]
    ], 8), 0.16);

    const spikeDirs = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        spikeDirs.push([Math.cos(a), 0, Math.sin(a)]);
    }
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const c = Math.cos(0.76);
        const s = Math.sin(0.76);
        spikeDirs.push([Math.cos(a) * c, s, Math.sin(a) * c]);
        spikeDirs.push([Math.cos(a) * c, -s, Math.sin(a) * c]);
    }
    spikeDirs.push([0, -1, 0]);

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    for (const [idx, d] of spikeDirs.entries()) {
        dirVec.set(d[0], d[1], d[2]).normalize();
        const spike = makeMesh(`flail_spike_${idx + 1}`, spikeGeo, idx === spikeDirs.length - 1 ? matBrass : matSteel);
        spike.position.set(
            dirVec.x * (L.rHead - 0.006 * S),
            L.ballCenterY + dirVec.y * (L.rHead - 0.006 * S),
            dirVec.z * (L.rHead - 0.006 * S)
        );
        spike.quaternion.setFromUnitVectors(upVec, dirVec);
        flailHeadPivot.add(spike);
    }
    spikeGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.14);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const pip = makeMesh(`flail_ember_stud_${i + 1}`, pipGeo, matEmber, false);
        pip.position.set(Math.cos(a) * (L.rHead * 1.03), L.ballCenterY, Math.sin(a) * (L.rHead * 1.03));
        flailHeadPivot.add(pip);
    }
    pipGeo.dispose();

    if (hasKnuckleGuard) {
        const guardTopY = bolsterY - 0.006 * S;
        const guardBotY = gripRes.pommelBottomY + 0.022 * S;
        const midY = (guardTopY + guardBotY) * 0.5;
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, guardTopY, L.bolsterW * 0.34],
            [0, guardTopY - 0.016 * S, 0.095 * S],
            [0, midY, 0.112 * S],
            [0, guardBotY + 0.016 * S, 0.088 * S],
            [0, guardBotY, 0.022 * S]
        ], [0.013 * S, 0.015 * S, 0.017 * S, 0.014 * S, 0.012 * S], 20, 8, {
            profile: 'strap', aspect: 0.65, widthHint: [1, 0, 0]
        }), 0.14);
        const bowMesh = markNamedPart(makeMesh('flail_knuckle_bow', bowGeo, matIron));
        animGroup.add(bowMesh);
        bowGeo.dispose();

        const knuckleStud = makeMesh('flail_knuckle_stud', rivetGeo, matBrass);
        knuckleStud.position.set(0, midY, 0.124 * S);
        animGroup.add(knuckleStud);

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('flail_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('flail_pommel_lanyard', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.010 * S], [0.012 * S, -0.128 * S, -0.016 * S]
        ], [0.014 * S, 0.020 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', flailHeadPivot, [0, L.ballCenterY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flail_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(flailHeadPivot, { name: 'col_flail_head', type: 'sphere', parentNode: flailHeadPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}