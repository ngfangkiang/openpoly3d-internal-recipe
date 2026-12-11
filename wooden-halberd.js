// Asset: wooden_halberd | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed stylized hardwood-and-forged-iron halberd with crescent axe blade, rear fluke, diamond pike, rune core, and skinned war tassel.

export const meta = {
    id: 'wooden_halberd',
    name: 'Wooden Halberd',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'halberd', 'polearm', 'wooden', 'medieval', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'walnut', 'ash_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.72, step: 0.08 },
        bladeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.08 },
        hasWarTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Oak Halberd',
            values: { woodFinish: 'oak', accentColor: '', shaftLength: 1.48, bladeScale: 1.0, hasWarTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Short Poleaxe',
            values: { woodFinish: 'ash_iron', accentColor: '', shaftLength: 1.24, bladeScale: 0.82, hasWarTassel: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Warden Great Halberd',
            values: { woodFinish: 'walnut', accentColor: '', shaftLength: 1.72, bladeScale: 1.22, hasWarTassel: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Runed Lantern Halberd',
            values: { woodFinish: 'walnut', accentColor: '#FF9E2C', shaftLength: 1.56, bladeScale: 1.08, hasWarTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Cleaver Pike',
            values: { woodFinish: 'ash_iron', accentColor: '#00E5FF', shaftLength: 1.40, bladeScale: 1.16, hasWarTassel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_round_buckler', 'ironbound_tower_spear', 'ranger_oak_crossbow', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'walnut', 'ash_iron'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.24, 1.72, 1.48);
    const bladeScale = clamp(options.bladeScale, 0.82, 1.22, 1.0);
    const hasWarTassel = options.hasWarTassel !== undefined ? Boolean(options.hasWarTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shaftLength, bladeScale, hasWarTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        oak: {
            wood: '#9C6B3F', woodDark: '#6E4726', blade: '#B8C4D0', iron: '#3A414A',
            brass: '#D4A24C', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        walnut: {
            wood: '#6E4726', woodDark: '#472D18', blade: '#C6D2DE', iron: '#343A44',
            brass: '#D9A84E', leather: '#4A2E1B', tassel: '#3B8C5A', glow: '#FF9E2C'
        },
        ash_iron: {
            wood: '#B49168', woodDark: '#7A5B3A', blade: '#B0BCC8', iron: '#363D46',
            brass: '#9AA6B4', leather: '#523824', tassel: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bs = bladeScale * S;
    const shaftLen = shaftLength * S;
    const L = strictLayout({
        S,
        bs,
        shaftLen,
        shaftBotY: -shaftLen * 0.48,
        shaftTopY: shaftLen * 0.52,
        rShaft: 0.023 * S,
        rGrip: 0.025 * S,
        rNeck: 0.032 * S,
        offhandY: -0.35 * S,
        headBaseY: shaftLen * 0.52 - 0.03 * S,
        socketThickX: 0.056 * bs,
        socketH: 0.19 * bs,
        socketD: 0.088 * bs,
        axeReachZ: 0.255 * bs,
        axeSpanY: 0.31 * bs,
        axeThickX: 0.034 * bs,
        flukeReachZ: 0.165 * bs,
        spearLen: 0.34 * bs,
        tasselLen: Math.min(0.145 * S, 0.155)
    });

    const matWood = makeMat('mat_halberd_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_halberd_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matBlade = makeMat('mat_halberd_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_halberd_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_halberd_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_halberd_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_halberd_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_halberd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_halberd_wood) matByName.mat_halberd_wood.color.set(p.wood);
        if (matByName.mat_halberd_wood_dark) matByName.mat_halberd_wood_dark.color.set(p.woodDark);
        if (matByName.mat_halberd_blade) matByName.mat_halberd_blade.color.set(p.blade);
        if (matByName.mat_halberd_iron) matByName.mat_halberd_iron.color.set(p.iron);
        if (matByName.mat_halberd_brass) matByName.mat_halberd_brass.color.set(p.brass);
        if (matByName.mat_halberd_leather) matByName.mat_halberd_leather.color.set(p.leather);
        if (matByName.mat_halberd_tassel) matByName.mat_halberd_tassel.color.set(p.tassel);
        if (matByName.mat_halberd_gem) {
            matByName.mat_halberd_gem.color.set(g);
            setDayEmissive(matByName.mat_halberd_gem, g, 0.28);
            setNightEmissive(matByName.mat_halberd_gem, g, 1.45);
        }
    });

    const shaftGroup = markNamedPart(makeGroup('halberd_shaft_group'));
    animGroup.add(shaftGroup);

    const yBot = L.shaftBotY;
    const yTop = L.shaftTopY;
    const shaftGeo = makeLatheProfile([
        [0, yBot],
        [L.rShaft * 1.15, yBot + 0.015 * S],
        [L.rShaft * 1.04, yBot + 0.14 * S],
        [L.rShaft * 0.96, L.offhandY - 0.11 * S],
        [L.rGrip * 1.02, L.offhandY],
        [L.rShaft * 0.96, L.offhandY + 0.11 * S],
        [L.rShaft * 0.94, -0.14 * S],
        [L.rGrip * 1.04, 0],
        [L.rShaft * 0.96, 0.14 * S],
        [L.rShaft * 1.05, yTop - 0.20 * S],
        [L.rNeck * 0.95, yTop - 0.05 * S],
        [L.rNeck * 0.85, yTop],
        [0, yTop]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh('halberd_shaft', shaftGeo, matWood));
    shaftGroup.add(shaftMesh);
    shaftGeo.dispose();

    const buttFerruleGeo = makeLatheProfile([
        [0, yBot - 0.055 * S],
        [L.rShaft * 0.72, yBot - 0.048 * S],
        [L.rShaft * 1.38, yBot - 0.012 * S],
        [L.rShaft * 1.44, yBot + 0.018 * S],
        [L.rShaft * 1.24, yBot + 0.032 * S],
        [L.rShaft * 1.22, yBot + 0.095 * S],
        [L.rShaft * 1.08, yBot + 0.105 * S],
        [0, yBot + 0.105 * S]
    ], 12);
    const buttFerrule = markNamedPart(makeMesh('halberd_butt_ferrule', buttFerruleGeo, matIron));
    shaftGroup.add(buttFerrule);
    buttFerruleGeo.dispose();

    const buttRingGeo = makeLatheProfile([
        [0, yBot + 0.082 * S],
        [L.rShaft * 1.38, yBot + 0.088 * S],
        [L.rShaft * 1.40, yBot + 0.104 * S],
        [L.rShaft * 1.22, yBot + 0.110 * S],
        [0, yBot + 0.110 * S]
    ], 12);
    shaftGroup.add(makeMesh('halberd_butt_brass_ring', buttRingGeo, matBrass));
    buttRingGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.115 * S, 0.036 * S, 0.028 * S, 0.034 * S, 0.25), 0.14);
    const buttSpike = markNamedPart(makeMesh('halberd_butt_spike', buttSpikeGeo, matBlade));
    buttSpike.rotation.x = Math.PI;
    buttSpike.position.set(0, yBot - 0.038 * S, 0);
    shaftGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.03, -0.115 * S, 0.115 * S, {
        turns: 5.5, samples: 44, thickness: 0.008 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    shaftGroup.add(markNamedPart(makeMesh('halberd_grip_wrap_main', mainWrapGeo, matLeather)));
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.01, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 4.5, samples: 36, thickness: 0.0075 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    shaftGroup.add(markNamedPart(makeMesh('halberd_grip_wrap_offhand', offWrapGeo, matLeather)));
    offWrapGeo.dispose();

    const collarProfile = (yCenter, rOuter, hCollar) => makeLatheProfile([
        [0, yCenter - hCollar * 0.5],
        [rOuter * 0.92, yCenter - hCollar * 0.45],
        [rOuter, yCenter - hCollar * 0.18],
        [rOuter, yCenter + hCollar * 0.18],
        [rOuter * 0.92, yCenter + hCollar * 0.45],
        [0, yCenter + hCollar * 0.5]
    ], 12);

    const gripCollars = [
        ['halberd_grip_collar_top', 0.125 * S, L.rGrip * 1.32, 0.030 * S, matBrass],
        ['halberd_grip_collar_bot', -0.125 * S, L.rGrip * 1.32, 0.030 * S, matBrass],
        ['halberd_offhand_collar_top', L.offhandY + 0.105 * S, L.rGrip * 1.26, 0.026 * S, matIron],
        ['halberd_offhand_collar_bot', L.offhandY - 0.105 * S, L.rGrip * 1.26, 0.026 * S, matIron]
    ];
    for (const [cName, cY, cRad, cH, cMat] of gripCollars) {
        const cGeo = collarProfile(cY, cRad, cH);
        shaftGroup.add(makeMesh(cName, cGeo, cMat));
        cGeo.dispose();
    }

    const langetLen = 0.26 * S;
    const langetY = L.headBaseY - langetLen * 0.46;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, langetLen, 0.024 * S, 0.004 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`halberd_langet_${sideTag}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaft * 1.06), langetY, 0);
        shaftGroup.add(langet);
        for (const [ri, frac] of [-0.36, -0.12, 0.12, 0.34].entries()) {
            const riv = makeMesh(`halberd_langet_rivet_${sideTag}_${ri}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaft * 1.06 + 0.006 * S), langetY + frac * langetLen, 0);
            shaftGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const headGroup = markNamedPart(makeGroup('halberd_head_group'));
    animGroup.add(headGroup);

    const neckCollarGeo = makeLatheProfile([
        [0, L.headBaseY - 0.045 * S],
        [L.rNeck * 1.15, L.headBaseY - 0.038 * S],
        [L.rNeck * 1.42, L.headBaseY - 0.012 * S],
        [L.rNeck * 1.38, L.headBaseY + 0.025 * S],
        [L.rNeck * 1.24, L.headBaseY + 0.048 * S],
        [0, L.headBaseY + 0.048 * S]
    ], 12);
    headGroup.add(markNamedPart(makeMesh('halberd_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketThickX * 1.28, 0.036 * bs, L.socketD * 1.48, 0.010 * bs, 2, 2.45), 0.14);
    const crossLug = makeMesh('halberd_cross_lug', lugGeo, matIron);
    crossLug.position.set(0, L.headBaseY + 0.022 * S, 0);
    headGroup.add(crossLug);
    lugGeo.dispose();

    const socketY = L.headBaseY + L.socketH * 0.56;
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketThickX, L.socketH, L.socketD, 0.014 * bs, 2, 2.45), 0.14);
    const socketBlock = markNamedPart(makeMesh('halberd_socket_block', socketGeo, matIron));
    socketBlock.position.set(0, socketY, 0);
    headGroup.add(socketBlock);
    socketGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.028 * bs, 0.008 * bs, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`halberd_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.socketThickX * 0.49), socketY, 0);
        headGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, socketY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * bs, 0)), 0.12);
    corePivot.add(makeMesh('halberd_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const axeCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * bs, -0.068 * bs],
        [0.095 * bs, -0.105 * bs],
        [0.165 * bs, -0.118 * bs],
        [0.195 * bs, -0.040 * bs],
        [0.195 * bs, 0.055 * bs],
        [0.160 * bs, 0.125 * bs],
        [0.088 * bs, 0.105 * bs],
        [0.018 * bs, 0.068 * bs]
    ], L.axeThickX * 1.18, 0.010 * bs, { axis: 'x', cornerRadius: 0.014 * bs, bevelSegments: 2 }), 0.10);
    const axeWoodCore = markNamedPart(makeMesh('halberd_axe_wood_core', axeCoreGeo, matWoodDark));
    axeWoodCore.position.set(0, socketY + 0.008 * bs, 0);
    headGroup.add(axeWoodCore);
    axeCoreGeo.dispose();

    const axeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.125 * bs, -0.095 * bs],
        [0.192 * bs, -0.155 * bs],
        [L.axeReachZ, -0.078 * bs],
        [L.axeReachZ * 1.04, 0.010 * bs],
        [L.axeReachZ * 0.98, 0.098 * bs],
        [0.185 * bs, 0.165 * bs],
        [0.120 * bs, 0.098 * bs],
        [0.155 * bs, 0.042 * bs],
        [0.155 * bs, -0.036 * bs]
    ], L.axeThickX * 0.82, 0.011 * bs, { axis: 'x', cornerRadius: 0.012 * bs, bevelSegments: 2 }), 0.16);
    const axeBlade = markNamedPart(makeMesh('halberd_axe_blade', axeBladeGeo, matBlade));
    axeBlade.position.set(0, socketY + 0.008 * bs, 0);
    headGroup.add(axeBlade);
    axeBladeGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const [ri, ry] of [-0.058 * bs, 0.064 * bs].entries()) {
            const aRiv = makeMesh(`halberd_axe_rivet_${sideTag}_${ri}`, rivetGeo, matBrass);
            aRiv.position.set(sx * (L.axeThickX * 0.59), socketY + ry, 0.138 * bs);
            headGroup.add(aRiv);
        }
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_halberd_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.72, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.28, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28, clipCircle: true });
    mountSurfaceDecal('halberd_crest_decal_l', axeWoodCore, crestMat, [0.088 * bs, 0.088 * bs], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0.006 * bs, 0], parent: headGroup
    });
    mountSurfaceDecal('halberd_crest_decal_r', axeWoodCore, crestMat, [0.088 * bs, 0.088 * bs], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [-0.006 * bs, 0], parent: headGroup
    });

    const flukeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketThickX * 0.82, 0.072 * bs, 0.068 * bs, 0.010 * bs, 2, 2.4), 0.12);
    const flukeBase = makeMesh('halberd_rear_fluke_base', flukeBaseGeo, matWoodDark);
    flukeBase.position.set(0, socketY + 0.012 * bs, -L.socketD * 0.52);
    headGroup.add(flukeBase);
    flukeBaseGeo.dispose();

    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.025 * bs, 0.044 * bs],
        [-0.098 * bs, 0.036 * bs],
        [-L.flukeReachZ, -0.026 * bs],
        [-L.flukeReachZ * 0.94, -0.056 * bs],
        [-0.105 * bs, -0.016 * bs],
        [-0.025 * bs, -0.036 * bs]
    ], L.axeThickX * 0.86, 0.009 * bs, { axis: 'x', cornerRadius: 0.008 * bs, bevelSegments: 2 }), 0.16);
    const rearFluke = markNamedPart(makeMesh('halberd_rear_fluke', flukeGeo, matBlade));
    rearFluke.position.set(0, socketY + 0.012 * bs, 0);
    headGroup.add(rearFluke);
    flukeGeo.dispose();

    const spearBaseY = socketY + L.socketH * 0.44;
    const spearCollarGeo = makeLatheProfile([
        [0, spearBaseY - 0.015 * bs],
        [0.034 * bs, spearBaseY - 0.010 * bs],
        [0.038 * bs, spearBaseY + 0.012 * bs],
        [0.028 * bs, spearBaseY + 0.042 * bs],
        [0.024 * bs, spearBaseY + 0.056 * bs],
        [0, spearBaseY + 0.056 * bs]
    ], 12);
    headGroup.add(markNamedPart(makeMesh('halberd_spear_collar', spearCollarGeo, matBrass)));
    spearCollarGeo.dispose();

    const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.spearLen, 0.068 * bs, 0.058 * bs, 0.040 * bs, 0.32), 0.16);
    const spearSpike = markNamedPart(makeMesh('halberd_spear_spike', spearGeo, matBlade));
    spearSpike.position.set(0, spearBaseY + 0.038 * bs, 0);
    headGroup.add(spearSpike);
    spearGeo.dispose();

    if (hasWarTassel) {
        const ringY = L.headBaseY - 0.012 * S;
        const ringZ = -L.rNeck * 1.48;
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('halberd_tassel_ring', ringGeo, matBrass);
        tasselRing.rotation.y = Math.PI * 0.5;
        tasselRing.position.set(0, ringY, ringZ);
        headGroup.add(tasselRing);
        ringGeo.dispose();

        const knotGeo = makeLatheProfile([
            [0, -0.016 * S],
            [0.013 * S, -0.012 * S],
            [0.015 * S, 0],
            [0.011 * S, 0.014 * S],
            [0, 0.016 * S]
        ], 10);
        const tasselKnot = makeMesh('halberd_tassel_knot', knotGeo, matBrass);
        tasselKnot.position.set(0, ringY - 0.018 * S, ringZ - 0.004 * S);
        headGroup.add(tasselKnot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.022 * S, ringZ - 0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('halberd_tassel_ribbon', [
            [0, 0, 0],
            [0.006 * S, -L.tasselLen * 0.48, -0.012 * S],
            [0.012 * S, -L.tasselLen, -0.022 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = spearBaseY + 0.038 * bs + L.spearLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(shaftGroup, { name: 'col_halberd_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_halberd_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}