// Asset: siege_pavise_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center
// Sculpted medieval siege pavise with central keel, heraldic escutcheon, rear straps, ground spikes, and hinged kickstand.

export const meta = {
    id: 'siege_pavise_shield',
    name: 'Siege Pavise Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'deployable_cover', 'energy_core'],
    sceneTags: ['shield', 'pavise', 'siege', 'medieval', 'paladin', 'tower_shield', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.18, min: 0.92, max: 1.42, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.76, step: 0.04 },
        fortificationStyle: { type: 'select', group: 'structure', default: 'full_siege', options: ['light_skirmish', 'spiked_bastion', 'full_siege'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Siege Pavise', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.18, shieldWidth: 0.62, fortificationStyle: 'full_siege', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skirmisher Pavise', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.92, shieldWidth: 0.48, fortificationStyle: 'light_skirmish', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Bulwark Pavise', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.42, shieldWidth: 0.76, fortificationStyle: 'full_siege', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Vigil Pavise', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.24, shieldWidth: 0.62, fortificationStyle: 'full_siege', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Bastion Wall', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 1.12, shieldWidth: 0.72, fortificationStyle: 'spiked_bastion', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_siege_crossbow', 'golden_aegis_greatsword', 'paladin_tower_gauntlet', 'medieval_timber_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.92, 1.42, 1.18);
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.76, 0.62);
    const fortificationStyle = pick(options.fortificationStyle, ['light_skirmish', 'spiked_bastion', 'full_siege'], 'full_siege');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, fortificationStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { field: '#2F6FD6', wood: '#8E623B', iron: '#4A525E', brass: '#B8C4D0', leather: '#5A3A22', cloth: '#29487A', glow: '#2F81F7' },
        epic: { field: '#5C3A7A', wood: '#6E4726', iron: '#3A414A', brass: '#C6A052', leather: '#472E20', cloth: '#3D2754', glow: '#A371F7' },
        legendary: { field: '#B8323E', wood: '#9C6B3F', iron: '#3E4652', brass: '#D4A24C', leather: '#5A3A22', cloth: '#8E2632', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSpikes = fortificationStyle !== 'light_skirmish';
    const hasKickstand = fortificationStyle === 'full_siege';

    const L = strictLayout({
        S,
        h: shieldHeight * S,
        w: shieldWidth * S,
        halfH: shieldHeight * S * 0.5,
        halfW: shieldWidth * S * 0.5,
        centerY: 0.04 * S,
        bodyD: 0.048 * S,
        rimD: 0.062 * S,
        backFaceZ: 0.064 * S,
        coreCenterZ: 0.088 * S,
        frontFaceZ: 0.112 * S,
        keelDepthZ: 0.056 * S,
        keelFrontZ: 0.168 * S,
        gripLen: 0.22 * S,
        rGrip: 0.022 * S,
        rBoss: 0.072 * S,
        rRivet: 0.011 * S,
        propHingeY: 0.04 * S + shieldHeight * S * 0.16,
        propLen: shieldHeight * S * 0.64
    });

    const matField = makeMat('mat_pavise_field', 'primary_surface', { color: pal.field, roughness: 0.50, metalness: 0.04, microKind: 'wood' });
    const matWood = makeMat('mat_pavise_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_pavise_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_pavise_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_pavise_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_pavise_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_pavise_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pavise_field) matByName.mat_pavise_field.color.set(p.field);
        if (matByName.mat_pavise_wood) matByName.mat_pavise_wood.color.set(p.wood);
        if (matByName.mat_pavise_iron) matByName.mat_pavise_iron.color.set(p.iron);
        if (matByName.mat_pavise_brass) matByName.mat_pavise_brass.color.set(p.brass);
        if (matByName.mat_pavise_cloth) matByName.mat_pavise_cloth.color.set(p.cloth);
        if (matByName.mat_pavise_gem) {
            matByName.mat_pavise_gem.color.set(g);
            setDayEmissive(matByName.mat_pavise_gem, g, 0.30);
            setNightEmissive(matByName.mat_pavise_gem, g, 1.45);
        }
    });

    const hwTop = L.halfW;
    const hwMid = L.halfW * 0.94;
    const hwBot = L.halfW * 0.78;
    const yTop = L.halfH;
    const yBot = -L.halfH;
    const notchW = L.halfW * 0.24;
    const notchDip = 0.055 * S;

    const rimPts = [
        [-hwBot, yBot],
        [hwBot, yBot],
        [hwMid, 0.06 * S],
        [hwTop, yTop - 0.10 * S],
        [hwTop * 0.72, yTop],
        [notchW, yTop],
        [notchW * 0.72, yTop - notchDip],
        [-notchW * 0.72, yTop - notchDip],
        [-notchW, yTop],
        [-hwTop * 0.72, yTop],
        [-hwTop, yTop - 0.10 * S],
        [-hwMid, 0.06 * S]
    ];
    const inset = 0.036 * S;
    const corePts = rimPts.map(([px, py]) => {
        const sx = px === 0 ? 0 : Math.sign(px);
        const nx = Math.abs(px) > inset ? px - sx * inset : px * 0.78;
        const ny = py > 0 ? py - inset * 0.85 : py + inset * 0.85;
        return [nx, ny];
    });

    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, L.rimD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2, holes: [corePts]
    }), 0.14);
    const rimMesh = markNamedPart(makeMesh('pavise_iron_rim', rimGeo, matIron));
    rimMesh.position.set(0, L.centerY, L.coreCenterZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corePts, L.bodyD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.08);
    const coreMesh = markNamedPart(makeMesh('pavise_timber_core', coreGeo, matField));
    coreMesh.position.set(0, L.centerY, L.coreCenterZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const keelH = L.h * 0.82;
    const keelW = L.w * 0.24;
    const keelProfile = [
        [0, keelH * 0.5],
        [L.keelDepthZ, keelH * 0.42],
        [L.keelDepthZ, -keelH * 0.42],
        [0, -keelH * 0.5]
    ];
    const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keelProfile, keelW, 0.014 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.15);
    const keelMesh = markNamedPart(makeMesh('pavise_central_keel', keelGeo, matWood));
    keelMesh.position.set(0, L.centerY - 0.02 * S, L.frontFaceZ - 0.006 * S);
    animGroup.add(keelMesh);
    keelGeo.dispose();

    const keelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(keelW * 0.56, keelH * 0.90, 0.018 * S, 0.006 * S, 2, 2.4));
    const keelCap = markNamedPart(makeMesh('pavise_keel_spine_strip', keelCapGeo, matBrass));
    keelCap.position.set(0, L.centerY - 0.02 * S, L.keelFrontZ - 0.004 * S);
    animGroup.add(keelCap);
    keelCapGeo.dispose();

    const escW = L.w * 0.42;
    const escH = L.h * 0.25;
    const escMesh = markNamedPart(makeMesh('pavise_heraldry_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(escW, escH, 0.022 * S, 0.008 * S, 2, 2.5)), matBrass));
    escMesh.position.set(0, L.centerY + L.halfH * 0.42, L.keelFrontZ + 0.004 * S);
    animGroup.add(escMesh);

    const heraldryMat = makeCanvasDecal('mat_pavise_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.brass,
            accentColor: glowHex,
            transparentBg: false
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18, transparent: false });
    mountSurfaceDecal('pavise_heraldry_decal', escMesh, heraldryMat, [escW * 0.84, escH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bandYList = [L.centerY + L.halfH * 0.64, L.centerY - L.halfH * 0.48];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [idx, by] of bandYList.entries()) {
        const bw = idx === 0 ? L.w * 0.92 : L.w * 0.80;
        const band = markNamedPart(makeMesh(`pavise_front_band_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.056 * S, 0.020 * S, 0.008 * S, 2, 2.5)), matIron));
        band.position.set(0, by, L.frontFaceZ + 0.006 * S);
        animGroup.add(band);
        for (const sx of [-0.42, -0.26, 0.26, 0.42]) {
            const riv = makeMesh(`front_band_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}_${Math.abs(Math.round(sx * 10))}`, rivetGeo, matBrass);
            riv.position.set(sx * bw, by, L.frontFaceZ + 0.017 * S);
            animGroup.add(riv);
        }
    }

    const cornerCoords = [
        ['tl', -hwTop * 0.82, L.centerY + yTop - 0.11 * S, 0.14],
        ['tr', hwTop * 0.82, L.centerY + yTop - 0.11 * S, -0.14],
        ['bl', -hwBot * 0.84, L.centerY + yBot + 0.09 * S, -0.10],
        ['br', hwBot * 0.84, L.centerY + yBot + 0.09 * S, 0.10]
    ];
    for (const [tag, cx, cy, rz] of cornerCoords) {
        const gusset = makeMesh(`pavise_corner_gusset_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, L.rimD + 0.018 * S, 0.012 * S, 2, 2.5)), matBrass);
        gusset.position.set(cx, cy, L.coreCenterZ);
        gusset.rotation.z = rz;
        animGroup.add(gusset);
        const riv = makeMesh(`corner_rivet_${tag}`, rivetGeo, matIron);
        riv.position.set(cx, cy, L.coreCenterZ + (L.rimD + 0.018 * S) * 0.5);
        animGroup.add(riv);
    }

    const bossY = L.centerY - 0.03 * S;
    const bossFrameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 1.18, 0], [L.rBoss * 1.12, 0.022 * S], [L.rBoss * 0.84, 0.044 * S], [0, 0.044 * S]
    ], 8), 0.16);
    bossFrameGeo.rotateX(Math.PI * 0.5);
    const bossHousing = markNamedPart(makeMesh('pavise_boss_housing', bossFrameGeo, matIron));
    bossHousing.position.set(0, bossY, L.keelFrontZ - 0.008 * S);
    animGroup.add(bossHousing);
    bossFrameGeo.dispose();

    const bossRingGeo = new THREE.TorusGeometry(L.rBoss * 0.92, 0.014 * S, 8, 12);
    const bossRing = makeMesh('pavise_boss_collar', bossRingGeo, matBrass);
    bossRing.position.set(0, bossY, L.keelFrontZ + 0.028 * S);
    animGroup.add(bossRing);
    bossRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bossY, L.keelFrontZ + 0.040 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    corePivot.add(makeMesh('pavise_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        for (const sx of [-1, 1]) {
            const runePip = makeMesh(`pavise_rune_pip_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.14 * S, 0.014 * S, 0.004 * S, 2, 2.4)), matGem, false);
            runePip.position.set(sx * (keelW * 0.44), bossY - 0.22 * S, L.frontFaceZ + 0.024 * S);
            animGroup.add(runePip);
        }
    }

    if (hasSpikes) {
        const embrasureCollar = markNamedPart(makeMesh('pavise_embrasure_collar', bakeConvexEdgeHighlight(makeRoundedBox(notchW * 2.4, 0.048 * S, L.rimD + 0.022 * S, 0.010 * S, 2, 2.5)), matBrass));
        embrasureCollar.position.set(0, L.centerY + yTop - notchDip - 0.018 * S, L.coreCenterZ);
        animGroup.add(embrasureCollar);

        const baseShoe = markNamedPart(makeMesh('pavise_iron_shoe', bakeConvexEdgeHighlight(makeRoundedBox(hwBot * 1.96, 0.068 * S, L.rimD + 0.022 * S, 0.012 * S, 2, 2.5)), matIron));
        baseShoe.position.set(0, L.centerY + yBot + 0.018 * S, L.coreCenterZ);
        animGroup.add(baseShoe);

        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.026 * S, 0.012 * S], [0.022 * S, 0.036 * S], [0.004 * S, 0.135 * S], [0, 0.145 * S]
        ], 6)));
        spikeGeo.rotateX(Math.PI);
        for (const [tag, sx] of [['l', -hwBot * 0.62], ['c', 0], ['r', hwBot * 0.62]]) {
            const spike = markNamedPart(makeMesh(`pavise_ground_spike_${tag}`, spikeGeo, matIron));
            spike.position.set(sx, L.centerY + yBot + 0.006 * S, L.coreCenterZ);
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    }

    const battenYList = [L.centerY + L.halfH * 0.56, 0.06 * S, -0.24 * S];
    for (const [idx, by] of battenYList.entries()) {
        const bw = idx === 2 ? L.w * 0.78 : L.w * 0.86;
        const batten = markNamedPart(makeMesh(`pavise_rear_batten_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.062 * S, 0.028 * S, 0.008 * S, 2, 2.4)), matWood));
        batten.position.set(0, by, L.backFaceZ - 0.010 * S);
        animGroup.add(batten);
        for (const sx of [-0.40, 0.40]) {
            const bolt = makeMesh(`rear_batten_bolt_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            bolt.position.set(sx * bw, by, L.backFaceZ - 0.025 * S);
            animGroup.add(bolt);
        }
    }
    rivetGeo.dispose();

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'pavise_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));
    makeStrutBetween('grip_mount_top', [0, L.gripLen * 0.44, 0], [0, L.gripLen * 0.52, L.backFaceZ], 0.014 * S, matIron, { embed: 0.014 * S, parent: animGroup });
    makeStrutBetween('grip_mount_bot', [0, -L.gripLen * 0.44, 0], [0, -L.gripLen * 0.52, L.backFaceZ], 0.014 * S, matIron, { embed: 0.014 * S, parent: animGroup });

    const offhandBar = markNamedPart(makeMesh('pavise_offhand_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.032 * S, 0.010 * S, 2, 2.4)), matLeather));
    offhandBar.position.set(0, -0.24 * S, 0);
    animGroup.add(offhandBar);
    for (const sx of [-0.065 * S, 0.065 * S]) {
        makeStrutBetween(`offhand_bracket_${sx > 0 ? 'l' : 'r'}`, [sx, -0.24 * S, 0], [sx, -0.24 * S, L.backFaceZ], 0.011 * S, matIron, { embed: 0.012 * S, parent: animGroup });
    }

    const padX = L.halfW * 0.44;
    const armPad = markNamedPart(makeMesh('pavise_forearm_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, 0.036 * S, 0.014 * S, 2, 2.5)), matCloth));
    armPad.position.set(padX, 0.04 * S, L.backFaceZ - 0.014 * S);
    animGroup.add(armPad);

    for (const [idx, sy] of [0.12 * S, -0.04 * S].entries()) {
        const strapGeo = makeTaperedTube([
            [padX - 0.065 * S, sy, L.backFaceZ],
            [padX - 0.045 * S, sy, L.backFaceZ - 0.065 * S],
            [padX, sy, L.backFaceZ - 0.088 * S],
            [padX + 0.045 * S, sy, L.backFaceZ - 0.065 * S],
            [padX + 0.065 * S, sy, L.backFaceZ]
        ], 0.018 * S, 10, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(`pavise_arm_strap_${idx + 1}`, strapGeo, matLeather)));
        strapGeo.dispose();

        const buckle = makeMesh(`pavise_strap_buckle_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.038 * S, 0.014 * S, 0.005 * S, 2, 2.4)), matBrass);
        buckle.position.set(padX, sy, L.backFaceZ - 0.088 * S);
        animGroup.add(buckle);
    }

    if (hasKickstand) {
        const hingeBlock = markNamedPart(makeMesh('pavise_prop_hinge_block', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.046 * S, 0.010 * S, 2, 2.5)), matIron));
        hingeBlock.position.set(0, L.propHingeY, L.backFaceZ - 0.018 * S);
        animGroup.add(hingeBlock);

        const propPivot = markNamedPart(mountPivotAtLocal('prop_leg_pivot', animGroup, [0, L.propHingeY, L.backFaceZ - 0.032 * S], {
            role: 'kickstand_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }, defaultOpenRatio: 0.65
        }));
        const propOffset = makeOffsetGroup(propPivot, 'prop_leg_offset', { rot: [0.34, 0, 0] });

        const propTimber = markNamedPart(makeMesh('pavise_prop_strut', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.propLen, 0.042 * S, 0.010 * S, 2, 2.4)), matWood));
        propTimber.position.set(0, -L.propLen * 0.5, 0);
        propOffset.add(propTimber);

        const propCollar = makeMesh('pavise_prop_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.070 * S, 0.056 * S, 0.056 * S, 0.008 * S, 2, 2.5)), matBrass);
        propCollar.position.set(0, -L.propLen * 0.45, 0);
        propOffset.add(propCollar);

        const propFoot = markNamedPart(makeMesh('pavise_prop_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.5)), matIron));
        propFoot.position.set(0, -L.propLen, 0);
        propOffset.add(propFoot);

        const quiverX = -L.halfW * 0.54;
        const quiverY = L.centerY + L.halfH * 0.24;
        const quiver = markNamedPart(makeMesh('pavise_bolt_quiver', bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.22 * S, 0.058 * S, 0.016 * S, 2, 2.4)), matLeather));
        quiver.position.set(quiverX, quiverY, L.backFaceZ - 0.026 * S);
        quiver.rotation.z = 0.14;
        animGroup.add(quiver);

        for (const [bIdx, bx] of [-0.016 * S, 0.016 * S].entries()) {
            const boltShaft = makeMesh(`pavise_quiver_bolt_${bIdx + 1}`, makeRoundedBox(0.014 * S, 0.14 * S, 0.014 * S, 0.004 * S, 2, 2.2), matWood);
            boltShaft.position.set(quiverX + bx - 0.016 * S, quiverY + 0.12 * S, L.backFaceZ - 0.026 * S);
            boltShaft.rotation.z = 0.14;
            animGroup.add(boltShaft);
            const fletch = makeMesh(`pavise_bolt_fletch_${bIdx + 1}`, makeRoundedBox(0.032 * S, 0.044 * S, 0.008 * S, 0.002 * S, 2, 2.2), matCloth);
            fletch.position.set(quiverX + bx - 0.024 * S, quiverY + 0.17 * S, L.backFaceZ - 0.026 * S);
            fletch.rotation.z = 0.14;
            animGroup.add(fletch);
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('grip_offhand', animGroup, [0, -0.24 * S, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, bossY, L.keelFrontZ + 0.075 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([rimMesh, coreMesh, keelMesh], { name: 'col_pavise_hull', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}