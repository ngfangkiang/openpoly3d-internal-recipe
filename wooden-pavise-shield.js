// Asset: wooden_pavise_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'wooden_pavise_shield',
    name: 'Wooden Pavise Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'deployable_cover', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'pavise', 'wooden', 'medieval', 'paladin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak_heraldic', options: ['oak_heraldic', 'ironwood_siege', 'royal_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.36, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.58, min: 0.48, max: 0.68, step: 0.04 },
        hasPropStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crossbowman Pavise', values: { woodFinish: 'oak_heraldic', accentColor: '', shieldHeight: 1.16, shieldWidth: 0.58, hasPropStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skirmisher Pavise', values: { woodFinish: 'oak_heraldic', accentColor: '', shieldHeight: 0.96, shieldWidth: 0.48, hasPropStand: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Siege Pavise', values: { woodFinish: 'royal_gilded', accentColor: '', shieldHeight: 1.36, shieldWidth: 0.68, hasPropStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Emberwatch Pavise', values: { woodFinish: 'ironwood_siege', accentColor: '#FF9E2C', shieldHeight: 1.20, shieldWidth: 0.60, hasPropStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Ironwood Wall', values: { woodFinish: 'ironwood_siege', accentColor: '#2F6FD6', shieldHeight: 1.04, shieldWidth: 0.66, hasPropStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_arbalest_crossbow', 'medieval_bolt_quiver', 'oak_tower_barricade', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak_heraldic', 'ironwood_siege', 'royal_gilded'], 'oak_heraldic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.96, 1.36, 1.16);
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.68, 0.58);
    const hasPropStand = options.hasPropStand !== undefined ? Boolean(options.hasPropStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shieldHeight, shieldWidth, hasPropStand, nightMode, scale: S });

    const rarityMap = { oak_heraldic: 'rare', ironwood_siege: 'epic', royal_gilded: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[woodFinish] || 'rare' });

    const PALETTES = {
        oak_heraldic: {
            wood: '#9C6B3F', woodDark: '#6E4726', iron: '#434B56', brass: '#D4A24C',
            leather: '#5A3A22', cloth: '#C93B4B', heraldBg: '#8A2B36', glow: '#FF9E2C'
        },
        ironwood_siege: {
            wood: '#6B4E37', woodDark: '#473222', iron: '#353C45', brass: '#B8904A',
            leather: '#452C1B', cloth: '#2F6FD6', heraldBg: '#273854', glow: '#00E5FF'
        },
        royal_gilded: {
            wood: '#8D5B34', woodDark: '#5B391E', iron: '#6C7684', brass: '#E2B454',
            leather: '#5E3820', cloth: '#2F6FD6', heraldBg: '#1F4B99', glow: '#F2A93B'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak_heraldic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        H: shieldHeight * S,
        W: shieldWidth * S,
        halfH: shieldHeight * 0.5 * S,
        halfW: shieldWidth * 0.5 * S,
        backZ: 0.068 * S,
        bodyD: 0.046 * S,
        coreZ: 0.091 * S,
        frontZ: 0.114 * S,
        spineD: 0.036 * S,
        crestD: 0.024 * S,
        ridgeFrontZ: 0.168 * S,
        rGrip: 0.022 * S,
        gripLen: 0.19 * S,
        rRivet: 0.011 * S,
        rSpike: 0.018 * S,
        spikeLen: 0.115 * S,
        propLen: shieldHeight * 0.56 * S,
        hasPropStand
    });

    const matWood = makeMat('mat_pavise_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_pavise_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_pavise_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pavise_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_pavise_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_pavise_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_pavise_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak_heraldic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pavise_wood) matByName.mat_pavise_wood.color.set(p.wood);
        if (matByName.mat_pavise_wood_dark) matByName.mat_pavise_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pavise_iron) matByName.mat_pavise_iron.color.set(p.iron);
        if (matByName.mat_pavise_brass) matByName.mat_pavise_brass.color.set(p.brass);
        if (matByName.mat_pavise_cloth) matByName.mat_pavise_cloth.color.set(p.cloth);
        if (matByName.mat_pavise_gem) {
            matByName.mat_pavise_gem.color.set(g);
            setDayEmissive(matByName.mat_pavise_gem, g, 0.28);
            setNightEmissive(matByName.mat_pavise_gem, g, 1.45);
        }
    });

    const hw = L.halfW;
    const hh = L.halfH;
    const bodyPts = [
        [-hw * 0.68, -hh],
        [hw * 0.68, -hh],
        [hw * 0.86, -hh * 0.72],
        [hw * 0.96, -hh * 0.15],
        [hw * 1.0, hh * 0.42],
        [hw * 0.90, hh * 0.84],
        [hw * 0.46, hh],
        [hw * 0.18, hh * 0.94],
        [-hw * 0.18, hh * 0.94],
        [-hw * 0.46, hh],
        [-hw * 0.90, hh * 0.84],
        [-hw * 1.0, hh * 0.42],
        [-hw * 0.96, -hh * 0.15],
        [-hw * 0.86, -hh * 0.72]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyD, 0.014 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.10);
    const bodyMesh = markNamedPart(makeMesh('pavise_timber_core', bodyGeo, matWood));
    bodyMesh.position.set(0, 0, L.coreZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const plankW = L.W * 0.165;
    const plankOffsets = [-0.34, -0.175, 0.175, 0.34];
    for (const [idx, frac] of plankOffsets.entries()) {
        const isOuter = Math.abs(frac) > 0.25;
        const pH = isOuter ? L.H * 0.78 : L.H * 0.88;
        const pGeo = makeRoundedBox(plankW, pH, 0.016 * S, 0.006 * S, 2, 2.35);
        const pMat = idx % 2 === 0 ? matWood : matWoodDark;
        const plank = makeMesh(`pavise_front_plank_${idx + 1}`, pGeo, pMat);
        plank.position.set(frac * L.W, 0.01 * S, L.frontZ + 0.002 * S);
        plank.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(plank);
        pGeo.dispose();
    }

    const spineBaseW = L.W * 0.27;
    const spineBasePts = [
        [-spineBaseW * 0.38, -hh * 0.93],
        [spineBaseW * 0.38, -hh * 0.93],
        [spineBaseW * 0.50, -hh * 0.40],
        [spineBaseW * 0.52, hh * 0.45],
        [spineBaseW * 0.40, hh * 0.90],
        [-spineBaseW * 0.40, hh * 0.90],
        [-spineBaseW * 0.52, hh * 0.45],
        [-spineBaseW * 0.50, -hh * 0.40]
    ];
    const spineBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineBasePts, L.spineD, 0.011 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.12);
    const spineBase = markNamedPart(makeMesh('pavise_spine_base', spineBaseGeo, matWoodDark));
    spineBase.position.set(0, 0, L.frontZ + L.spineD * 0.5 - 0.006 * S);
    animGroup.add(spineBase);
    spineBaseGeo.dispose();

    const crestW = L.W * 0.145;
    const crestPts = [
        [-crestW * 0.35, -hh * 0.88],
        [crestW * 0.35, -hh * 0.88],
        [crestW * 0.50, 0],
        [crestW * 0.38, hh * 0.86],
        [-crestW * 0.38, hh * 0.86],
        [-crestW * 0.50, 0]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.crestD, 0.009 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const crestMesh = markNamedPart(makeMesh('pavise_spine_crest', crestGeo, matWood));
    crestMesh.position.set(0, 0, L.frontZ + L.spineD + L.crestD * 0.5 - 0.010 * S);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const bandYList = [hh * 0.58, -hh * 0.56];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [bIdx, bY] of bandYList.entries()) {
        const tagY = bIdx === 0 ? 'top' : 'bot';
        const spanW = (bIdx === 0 ? hw * 0.88 : hw * 0.78) - spineBaseW * 0.44;
        for (const sx of [-1, 1]) {
            const tagX = sx > 0 ? 'l' : 'r';
            const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.4), 0.14);
            const band = makeMesh(`pavise_iron_band_${tagY}_${tagX}`, bandGeo, matIron);
            band.position.set(sx * (spineBaseW * 0.44 + spanW * 0.5 - 0.008 * S), bY, L.frontZ + 0.014 * S);
            animGroup.add(band);
            bandGeo.dispose();

            for (const rFrac of [0.28, 0.76]) {
                const riv = makeMesh(`pavise_band_rivet_${tagY}_${tagX}_${rFrac > 0.5 ? 'o' : 'i'}`, rivetGeo, matBrass);
                riv.position.set(sx * (spineBaseW * 0.44 + spanW * rFrac), bY, L.frontZ + 0.026 * S);
                animGroup.add(riv);
            }
        }
    }

    const cornerSpecs = [
        { tag: 'tl', x: hw * 0.74, y: hh * 0.80, rz: -0.22 },
        { tag: 'tr', x: -hw * 0.74, y: hh * 0.80, rz: 0.22 },
        { tag: 'bl', x: hw * 0.64, y: -hh * 0.84, rz: 0.26 },
        { tag: 'br', x: -hw * 0.64, y: -hh * 0.84, rz: -0.26 }
    ];
    for (const c of cornerSpecs) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, L.bodyD + 0.024 * S, 0.012 * S, 2, 2.45), 0.14);
        const cap = makeMesh(`pavise_corner_cap_${c.tag}`, capGeo, matIron);
        cap.position.set(c.x, c.y, L.coreZ + 0.004 * S);
        cap.rotation.z = c.rz;
        animGroup.add(cap);
        capGeo.dispose();

        const cRiv = makeMesh(`pavise_corner_rivet_${c.tag}`, rivetGeo, matBrass);
        cRiv.position.set(c.x * 0.96, c.y, L.frontZ + 0.020 * S);
        animGroup.add(cRiv);
    }

    const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(hw * 0.56, 0.044 * S, L.bodyD + 0.026 * S, 0.010 * S, 2, 2.5), 0.14);
    const notchTrim = markNamedPart(makeMesh('pavise_crown_notch_trim', notchGeo, matIron));
    notchTrim.position.set(0, hh * 0.94, L.coreZ + 0.004 * S);
    animGroup.add(notchTrim);
    notchGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.spikeLen],
        [L.rSpike * 0.25, -L.spikeLen * 0.72],
        [L.rSpike * 0.82, -L.spikeLen * 0.18],
        [L.rSpike * 1.15, 0],
        [L.rSpike * 1.15, 0.026 * S],
        [0, 0.026 * S]
    ], 10), 0.14);
    for (const sx of [-1, 1]) {
        const spike = markNamedPart(makeMesh(`pavise_ground_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matIron));
        spike.position.set(sx * hw * 0.44, -hh + 0.008 * S, L.coreZ + 0.005 * S);
        animGroup.add(spike);
    }
    spikeGeo.dispose();

    const escW = L.W * 0.34;
    const escH = L.H * 0.24;
    const escPts = [
        [-escW * 0.5, escH * 0.5],
        [escW * 0.5, escH * 0.5],
        [escW * 0.46, -escH * 0.08],
        [0, -escH * 0.5],
        [-escW * 0.46, -escH * 0.08]
    ];
    const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escPts, 0.022 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.12);
    const escMesh = markNamedPart(makeMesh('pavise_escutcheon_plaque', escGeo, matBrass));
    escMesh.position.set(0, hh * 0.26, L.ridgeFrontZ + 0.006 * S);
    animGroup.add(escMesh);
    escGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_pavise_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.22 });
    mountSurfaceDecal('pavise_heraldry_decal', escMesh, heraldryMat, [escW * 0.78, escH * 0.72], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const bossY = -hh * 0.14;
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.072 * S, 0],
        [0.068 * S, 0.020 * S],
        [0.048 * S, 0.036 * S],
        [0, 0.038 * S]
    ], 12), 0.15);
    bossGeo.rotateX(Math.PI * 0.5);
    const bossMesh = markNamedPart(makeMesh('pavise_boss_housing', bossGeo, matIron));
    bossMesh.position.set(0, bossY, L.ridgeFrontZ - 0.008 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bossY, L.ridgeFrontZ + 0.030 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    gemGeo.scale(1.0, 1.22, 0.55);
    corePivot.add(makeMesh('pavise_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.078 * S, 0.016 * S, 0.006 * S, 2, 2.4), 0.14);
    const patchMesh = markNamedPart(makeMesh('pavise_battle_patch', patchGeo, matIron));
    patchMesh.position.set(hw * 0.58, hh * 0.24, L.frontZ + 0.012 * S);
    patchMesh.rotation.z = 0.14;
    animGroup.add(patchMesh);
    patchGeo.dispose();
    const pRiv = makeMesh('pavise_patch_rivet', rivetGeo, matBrass);
    pRiv.position.set(hw * 0.58, hh * 0.24, L.frontZ + 0.022 * S);
    animGroup.add(pRiv);

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const tasselRing = makeMesh('pavise_tassel_ring', ringGeo, matBrass);
    tasselRing.position.set(-hw * 0.88, hh * 0.56, L.coreZ);
    tasselRing.rotation.y = Math.PI * 0.5;
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [-hw * 0.90, hh * 0.55, L.coreZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('pavise_pennant_tassel', [
        [0, 0, 0], [-0.018 * S, -0.068 * S, -0.010 * S], [-0.028 * S, -0.140 * S, -0.014 * S]
    ], [0.014 * S, 0.024 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
    }

    for (const [idx, bY] of [hh * 0.44, -hh * 0.44].entries()) {
        const battenW = idx === 0 ? L.W * 0.84 : L.W * 0.74;
        const battenGeo = makeRoundedBox(battenW, 0.064 * S, 0.032 * S, 0.008 * S, 2, 2.3);
        const batten = markNamedPart(makeMesh(`pavise_rear_batten_${idx === 0 ? 'top' : 'bot'}`, battenGeo, matWoodDark));
        batten.position.set(0, bY, L.backZ - 0.012 * S);
        animGroup.add(batten);
        battenGeo.dispose();

        for (const sx of [-1, 1]) {
            const nail = makeMesh(`pavise_rear_nail_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            nail.position.set(sx * battenW * 0.38, bY, L.backZ - 0.028 * S);
            animGroup.add(nail);
        }
    }

    const gripGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.15, -L.gripLen * 0.48],
        [L.rGrip * 0.96, -L.gripLen * 0.22],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.96, L.gripLen * 0.22],
        [L.rGrip * 1.15, L.gripLen * 0.48],
        [0, L.gripLen * 0.5]
    ], 12);
    const gripMesh = markNamedPart(makeMesh('pavise_grip_handle', gripGeo, matWoodDark));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.40, L.gripLen * 0.40, {
        turns: 4.5, width: 0.020 * S, thickness: 0.005 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh('pavise_grip_wrap', wrapGeo, matLeather);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const bracket = makeStrutBetween(
            `pavise_grip_bracket_${sy > 0 ? 'top' : 'bot'}`,
            [0, sy * L.gripLen * 0.46, 0],
            [0, sy * L.gripLen * 0.54, L.backZ + 0.012 * S],
            0.015 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(bracket);
    }

    const padX = -hw * 0.46;
    const padGeo = makeRoundedBox(0.145 * S, 0.23 * S, 0.032 * S, 0.012 * S, 2, 2.5);
    const padMesh = markNamedPart(makeMesh('pavise_arm_cushion', padGeo, matLeather));
    padMesh.position.set(padX, 0, L.backZ - 0.010 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    for (const sy of [-1, 1]) {
        const sY = sy * 0.072 * S;
        const strapPts = [
            [padX - 0.062 * S, sY, L.backZ + 0.006 * S],
            [padX - 0.056 * S, sY, L.backZ - 0.068 * S],
            [padX, sY, L.backZ - 0.098 * S],
            [padX + 0.056 * S, sY, L.backZ - 0.068 * S],
            [padX + 0.062 * S, sY, L.backZ + 0.006 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 16, 6, {
            profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0]
        });
        const strapMesh = markNamedPart(makeMesh(`pavise_arm_strap_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.14);
        const buckle = makeMesh(`pavise_strap_buckle_${sy > 0 ? 'top' : 'bot'}`, buckleGeo, matBrass);
        buckle.position.set(padX, sY, L.backZ - 0.100 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    if (L.hasPropStand) {
        const propX = hw * 0.44;
        const propY = hh * 0.42;
        const hingeZ = L.backZ - 0.032 * S;

        const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.048 * S, 0.042 * S, 0.008 * S, 2, 2.45), 0.14);
        const hingeMesh = markNamedPart(makeMesh('pavise_prop_hinge', hingeGeo, matIron));
        hingeMesh.position.set(propX, propY, hingeZ + 0.012 * S);
        animGroup.add(hingeMesh);
        hingeGeo.dispose();

        const propPivot = markNamedPart(mountPivotAtLocal('prop_leg_pivot', animGroup, [propX, propY, hingeZ], {
            role: 'prop_kickstand', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }
        }));
        const propOffset = makeOffsetGroup(propPivot, 'prop_leg_offset', { rot: [0.36, 0, 0] });

        const strutGeo = makeRoundedBox(0.038 * S, L.propLen, 0.036 * S, 0.008 * S, 2, 2.35);
        const strutMesh = markNamedPart(makeMesh('pavise_prop_strut', strutGeo, matWoodDark));
        strutMesh.position.set(0, -L.propLen * 0.5, 0);
        propOffset.add(strutMesh);
        strutGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.040 * S, 0.044 * S, 0.007 * S, 2, 2.4), 0.14);
        const collarMesh = makeMesh('pavise_prop_collar', collarGeo, matIron);
        collarMesh.position.set(0, -L.propLen * 0.90, 0);
        propOffset.add(collarMesh);
        collarGeo.dispose();

        const propTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.078 * S],
            [0.014 * S, -0.018 * S],
            [0.018 * S, 0.016 * S],
            [0, 0.016 * S]
        ], 8), 0.14);
        const propTip = markNamedPart(makeMesh('pavise_prop_spike', propTipGeo, matIron));
        propTip.position.set(0, -L.propLen, 0);
        propOffset.add(propTip);
        propTipGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, hh * 0.94, L.frontZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_pavise_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}