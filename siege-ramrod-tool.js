// Asset: siege_ramrod_tool | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed artillery ramrod with sculpted rammer drum, windowed heat-core collar, and swappable tail attachments.

export const meta = {
    id: 'siege_ramrod_tool',
    name: 'Siege Ramrod Tool',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'siege_tool'],
    sceneTags: ['tool', 'weapon', 'ramrod', 'siege', 'artillery', 'medieval', 'dwarf', 'blacksmith', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'royal_siege', options: ['iron_garrison', 'royal_siege', 'ember_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.24, max: 1.80, step: 0.12 },
        headDiameter: { type: 'number', group: 'proportion', default: 0.145, min: 0.118, max: 0.172, step: 0.012 },
        tailAttachment: { type: 'select', group: 'structure', default: 'sponge_swab', options: ['sponge_swab', 'worm_extractor', 'iron_buttcap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Siege Rammer', values: { edition: 'royal_siege', accentColor: '', shaftLength: 1.56, headDiameter: 0.145, tailAttachment: 'sponge_swab', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garrison Short Rod', values: { edition: 'iron_garrison', accentColor: '', shaftLength: 1.24, headDiameter: 0.118, tailAttachment: 'iron_buttcap', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Bombard Heavy Rammer', values: { edition: 'royal_siege', accentColor: '', shaftLength: 1.80, headDiameter: 0.172, tailAttachment: 'sponge_swab', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Foundry Night', values: { edition: 'ember_foundry', accentColor: '#FF8C2B', shaftLength: 1.60, headDiameter: 0.152, tailAttachment: 'worm_extractor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wad-Worm Extractor', values: { edition: 'ember_foundry', accentColor: '#00E5FF', shaftLength: 1.48, headDiameter: 0.165, tailAttachment: 'worm_extractor', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['siege_bombard_cannon', 'iron_gunpowder_keg', 'artillery_shell_crate', 'foundry_siege_engineer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['iron_garrison', 'royal_siege', 'ember_foundry'], 'royal_siege');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.24, 1.80, 1.56);
    const headDiameter = clamp(options.headDiameter, 0.118, 0.172, 0.145);
    const tailAttachment = pick(options.tailAttachment, ['sponge_swab', 'worm_extractor', 'iron_buttcap'], 'sponge_swab');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ edition, accentColor, shaftLength, headDiameter, tailAttachment, nightMode, scale: S });

    const rarityMap = { iron_garrison: 'rare', royal_siege: 'epic', ember_foundry: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[edition] || 'epic'
    });

    const PALETTES = {
        iron_garrison: { wood: '#8B5E38', leather: '#4D3320', iron: '#4B535E', brass: '#B69A64', wool: '#E6DEC8', cloth: '#395A7F', glow: '#4FC3F7' },
        royal_siege: { wood: '#9C6B3F', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', wool: '#EFE6D2', cloth: '#C93B4B', glow: '#FF9E2C' },
        ember_foundry: { wood: '#6E4726', leather: '#3B2518', iron: '#2F343C', brass: '#C77D3B', wool: '#D8CFC0', cloth: '#9E3228', glow: '#FF6B1A' }
    };
    const pal = PALETTES[edition] || PALETTES.royal_siege;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = shaftLength * S;
    const shaftTopY = totalLen * 0.44;
    const shaftBotY = -totalLen * 0.56;
    const rHead = headDiameter * 0.5 * S;
    const neckBaseY = shaftTopY - 0.055 * S;
    const cageBotY = neckBaseY + 0.065 * S;
    const cageH = 0.095 * S;
    const cageTopY = cageBotY + cageH;
    const headBaseY = cageTopY + 0.014 * S;
    const headH = Math.max(0.165 * S, rHead * 2.45);
    const headTopY = headBaseY + headH;

    const L = strictLayout({
        S,
        totalLen,
        shaftTopY,
        shaftBotY,
        rShaft: 0.024 * S,
        rGrip: 0.029 * S,
        gripLen: 0.24 * S,
        offhandY: -totalLen * 0.22,
        offhandLen: 0.19 * S,
        gaugeY: totalLen * 0.175,
        neckBaseY,
        cageBotY,
        cageH,
        cageTopY,
        headBaseY,
        headH,
        headTopY,
        rHead,
        rRivet: 0.0085 * S,
        tailBaseY: shaftBotY + 0.025 * S
    });

    const matWood = makeMat('mat_ramrod_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matLeather = makeMat('mat_ramrod_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_ramrod_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_ramrod_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matWool = makeMat('mat_ramrod_wool', 'cloth_accent', { color: pal.wool, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matCloth = makeMat('mat_ramrod_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_ramrod_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.royal_siege;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramrod_wood) matByName.mat_ramrod_wood.color.set(p.wood);
        if (matByName.mat_ramrod_leather) matByName.mat_ramrod_leather.color.set(p.leather);
        if (matByName.mat_ramrod_iron) matByName.mat_ramrod_iron.color.set(p.iron);
        if (matByName.mat_ramrod_brass) matByName.mat_ramrod_brass.color.set(p.brass);
        if (matByName.mat_ramrod_wool) matByName.mat_ramrod_wool.color.set(p.wool);
        if (matByName.mat_ramrod_cloth) matByName.mat_ramrod_cloth.color.set(p.cloth);
        if (matByName.mat_ramrod_core) {
            matByName.mat_ramrod_core.color.set(g);
            setDayEmissive(matByName.mat_ramrod_core, g, 0.28);
            setNightEmissive(matByName.mat_ramrod_core, g, 1.45);
        }
    });

    const segMed = lodSeg(16, 10);
    const segHi = lodSeg(22, 12);

    // 1. Primary Sculpted Ashwood Shaft
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.88, L.shaftBotY],
        [L.rShaft * 0.94, L.offhandY - 0.12 * S],
        [L.rShaft * 1.06, L.offhandY],
        [L.rShaft * 0.96, L.offhandY + 0.14 * S],
        [L.rShaft * 1.08, 0],
        [L.rShaft * 0.98, L.gaugeY],
        [L.rShaft * 1.12, L.neckBaseY + 0.02 * S],
        [L.rShaft * 1.04, L.shaftTopY],
        [0, L.shaftTopY]
    ], segMed, null, 36);
    const shaftMesh = markNamedPart(makeMesh('ramrod_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Primary Hand Grip (centered strictly at [0, 0, 0]) + Brass Collars
    const gripWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.07, -L.gripLen * 0.5, L.gripLen * 0.5, {
        turns: 6.5, samples: 64, thickness: 0.0065 * S, width: 0.032 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('ramrod_primary_grip', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const makeCollarGeo = (rIn, rOut, h) => bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -h * 0.5], [rIn, -h * 0.5], [rOut, -h * 0.34],
        [rOut * 1.08, 0], [rOut, h * 0.34], [rIn, h * 0.5], [0, h * 0.5]
    ], segMed, null, 32), 0.12);

    const gripCollarGeo = makeCollarGeo(L.rShaft * 0.95, L.rGrip * 1.24, 0.034 * S);
    for (const [idx, yPos] of [L.gripLen * 0.5 + 0.010 * S, -L.gripLen * 0.5 - 0.010 * S].entries()) {
        const collar = makeMesh(`grip_collar_${idx === 0 ? 'top' : 'bot'}`, gripCollarGeo, matBrass);
        collar.position.set(0, yPos, 0);
        animGroup.add(collar);
    }
    gripCollarGeo.dispose();

    // 3. Offhand Secondary Grip + Iron Ferrules
    const offWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.05, L.offhandY - L.offhandLen * 0.5, L.offhandY + L.offhandLen * 0.5, {
        turns: 5.5, samples: 52, thickness: 0.006 * S, width: 0.030 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offWrap = markNamedPart(makeMesh('ramrod_offhand_grip', offWrapGeo, matLeather));
    animGroup.add(offWrap);
    offWrapGeo.dispose();

    const offCollarGeo = makeCollarGeo(L.rShaft * 0.92, L.rGrip * 1.18, 0.028 * S);
    for (const [idx, yPos] of [L.offhandY + L.offhandLen * 0.5 + 0.008 * S, L.offhandY - L.offhandLen * 0.5 - 0.008 * S].entries()) {
        const ferr = makeMesh(`offhand_ferrule_${idx === 0 ? 'top' : 'bot'}`, offCollarGeo, matIron);
        ferr.position.set(0, yPos, 0);
        animGroup.add(ferr);
    }
    offCollarGeo.dispose();

    // 4. Mid-Shaft Calibrated Charge-Depth Gauge Band + Front Crest & Back Hardware
    const gaugeSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.056 * S], [L.rShaft * 0.96, -0.056 * S], [L.rShaft * 1.32, -0.044 * S],
        [L.rShaft * 1.24, -0.028 * S], [L.rShaft * 1.24, 0.028 * S],
        [L.rShaft * 1.32, 0.044 * S], [L.rShaft * 0.96, 0.056 * S], [0, 0.056 * S]
    ], segMed, null, 34), 0.12);
    const gaugeSleeve = markNamedPart(makeMesh('ramrod_depth_gauge_band', gaugeSleeveGeo, matIron));
    gaugeSleeve.position.set(0, L.gaugeY, 0);
    animGroup.add(gaugeSleeve);
    gaugeSleeveGeo.dispose();

    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.074 * S, 0.018 * S, 0.005 * S, 2, 2.4), 0.12);
    const crestPlate = markNamedPart(makeMesh('ramrod_guild_plate', crestPlateGeo, matBrass));
    crestPlate.position.set(0, L.gaugeY, L.rShaft * 1.22);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_ramrod_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        for (let i = 0; i < 4; i++) {
            const yy = h * (0.24 + i * 0.17);
            ctx2d.fillRect(w * 0.18, yy, w * (i % 2 === 0 ? 0.64 : 0.42), 8);
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.84, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('XII', w * 0.5, h * 0.20, w * 0.72);
    }, { width: 256, height: 320, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('ramrod_crest_decal', crestPlate, crestDecalMat, [0.036 * S, 0.058 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.088 * S, 0.016 * S, 0.005 * S, 2, 2.4), 0.10);
    const backBar = makeMesh('ramrod_back_strap', backBarGeo, matBrass);
    backBar.position.set(0, L.gaugeY, -L.rShaft * 1.20);
    animGroup.add(backBar);
    backBarGeo.dispose();

    const stapleGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
    const backStaple = makeMesh('ramrod_back_staple', stapleGeo, matIron);
    backStaple.position.set(0, L.gaugeY, -L.rShaft * 1.44);
    backStaple.rotation.y = Math.PI * 0.5;
    animGroup.add(backStaple);
    stapleGeo.dispose();

    // 5. Asymmetric Side Lanyard Ring + Skinned Cloth Pennant Tassel (<= 0.15 m)
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const sideRing = makeMesh('ramrod_lanyard_ring', ringGeo, matBrass);
    sideRing.position.set(L.rGrip * 1.38, L.gripLen * 0.5 + 0.010 * S, 0);
    sideRing.rotation.y = Math.PI * 0.5;
    animGroup.add(sideRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [L.rGrip * 1.56, L.gripLen * 0.5 + 0.006 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tasselRig = makeSkinnedTube('ramrod_lanyard_tassel', [
        [0, 0, 0], [0.016 * S, -0.062 * S, -0.008 * S], [0.024 * S, -0.142 * S, -0.014 * S]
    ], [0.013 * S, 0.022 * S, 0.007 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tasselRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 6. Reinforced Rammer Neck, 4 Forged Gussets & Windowed Heat-Core Cage
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckBaseY],
        [L.rShaft * 0.96, L.neckBaseY],
        [L.rShaft * 1.48, L.neckBaseY + 0.020 * S],
        [L.rShaft * 1.62, L.cageBotY - 0.008 * S],
        [L.rHead * 0.68, L.cageBotY],
        [L.rHead * 0.64, L.cageBotY + 0.014 * S],
        [0, L.cageBotY + 0.014 * S]
    ], segHi, null, 34), 0.14);
    const neckMesh = markNamedPart(makeMesh('rammer_neck_socket', neckGeo, matIron));
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rShaft * 0.92, -0.055 * S],
        [L.rShaft * 1.48, -0.036 * S],
        [L.rHead * 0.68, 0.024 * S],
        [L.rHead * 0.56, 0.034 * S],
        [L.rShaft * 0.88, 0.012 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const gusset = makeMesh(`rammer_neck_gusset_${i}`, gussetGeo, matBrass);
        gusset.position.set(0, L.neckBaseY + 0.044 * S, 0);
        gusset.rotation.y = ang;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const cageTopCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cageTopY - 0.014 * S],
        [L.rHead * 0.66, L.cageTopY - 0.014 * S],
        [L.rHead * 0.78, L.cageTopY],
        [L.rHead * 0.86, L.headBaseY + 0.012 * S],
        [0, L.headBaseY + 0.012 * S]
    ], segHi, null, 34), 0.14);
    const cageTopCollar = markNamedPart(makeMesh('rammer_cage_top_collar', cageTopCollarGeo, matIron));
    animGroup.add(cageTopCollar);
    cageTopCollarGeo.dispose();

    const rCage = L.rHead * 0.62;
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const ribGeo = makeTaperedTube([
            [cx * rCage * 0.84, L.cageBotY - 0.006 * S, cz * rCage * 0.84],
            [cx * rCage * 1.12, L.cageBotY + L.cageH * 0.5, cz * rCage * 1.12],
            [cx * rCage * 0.92, L.cageTopY + 0.006 * S, cz * rCage * 0.92]
        ], [0.011 * S, 0.013 * S, 0.011 * S], 10, 8, { profile: 'round' });
        const rib = makeMesh(`rammer_cage_rib_${i}`, ribGeo, matBrass);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cageBotY + L.cageH * 0.5, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(Math.min(0.032 * S, L.rHead * 0.42), 0)), 0.14);
    corePivot.add(makeMesh('rammer_heat_core', coreGeo, matCore, false));
    coreGeo.dispose();

    // 7. Heavy Sculpted Rammer Drum + Twin Stepped Brass Hoops + Rivets + Top Crown Boss
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headBaseY],
        [L.rHead * 0.80, L.headBaseY],
        [L.rHead * 0.96, L.headBaseY + L.headH * 0.14],
        [L.rHead * 0.90, L.headBaseY + L.headH * 0.34],
        [L.rHead * 0.92, L.headBaseY + L.headH * 0.66],
        [L.rHead * 1.04, L.headBaseY + L.headH * 0.86],
        [L.rHead * 0.98, L.headTopY],
        [L.rHead * 0.72, L.headTopY],
        [L.rHead * 0.58, L.headTopY - 0.018 * S],
        [0, L.headTopY - 0.022 * S]
    ], segHi, null, 34), 0.14);
    const rammerDrum = markNamedPart(makeMesh('rammer_head_drum', drumGeo, matIron));
    animGroup.add(rammerDrum);
    drumGeo.dispose();

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rHead * 0.92, -0.016 * S],
        [L.rHead * 1.12, -0.011 * S],
        [L.rHead * 1.14, 0],
        [L.rHead * 1.12, 0.011 * S],
        [L.rHead * 0.92, 0.016 * S],
        [0, 0.016 * S]
    ], segHi, null, 30), 0.14);
    const hoopBotY = L.headBaseY + L.headH * 0.24;
    const hoopTopY = L.headBaseY + L.headH * 0.74;
    const hoopBot = markNamedPart(makeMesh('rammer_hoop_bot', hoopGeo, matBrass));
    hoopBot.position.set(0, hoopBotY, 0);
    animGroup.add(hoopBot);
    const hoopTop = markNamedPart(makeMesh('rammer_hoop_top', hoopGeo, matBrass));
    hoopTop.position.set(0, hoopTopY, 0);
    animGroup.add(hoopTop);
    hoopGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rx = Math.cos(ang) * (L.rHead * 1.11);
        const rz = Math.sin(ang) * (L.rHead * 1.11);
        const rivT = makeMesh(`rammer_rivet_top_${i}`, rivetGeo, matIron);
        rivT.position.set(rx, hoopTopY, rz);
        animGroup.add(rivT);
        const rivB = makeMesh(`rammer_rivet_bot_${i}`, rivetGeo, matIron);
        rivB.position.set(rx, hoopBotY, rz);
        animGroup.add(rivB);
    }
    rivetGeo.dispose();

    const crownBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headTopY - 0.024 * S],
        [L.rHead * 0.54, L.headTopY - 0.024 * S],
        [L.rHead * 0.56, L.headTopY - 0.008 * S],
        [L.rHead * 0.48, L.headTopY - 0.002 * S],
        [0, L.headTopY - 0.002 * S]
    ], segMed, null, 32), 0.12);
    const crownBoss = markNamedPart(makeMesh('rammer_crown_boss', crownBossGeo, matBrass));
    animGroup.add(crownBoss);
    crownBossGeo.dispose();

    const crownDecalMat = makeCanvasDecal('mat_ramrod_crown_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
    const crownDia = L.rHead * 0.86;
    mountSurfaceDecal('rammer_crown_medallion', crownBoss, crownDecalMat, [crownDia, crownDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 8. Rear Tail Ferrule + Swappable Structure Attachment (`sponge_swab` | `worm_extractor` | `iron_buttcap`)
    const tailFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tailBaseY - 0.055 * S],
        [L.rShaft * 1.42, L.tailBaseY - 0.055 * S],
        [L.rShaft * 1.36, L.tailBaseY - 0.020 * S],
        [L.rShaft * 1.18, L.tailBaseY + 0.025 * S],
        [L.rShaft * 0.94, L.tailBaseY + 0.042 * S],
        [0, L.tailBaseY + 0.042 * S]
    ], segMed, null, 34), 0.12);
    const tailFerrule = markNamedPart(makeMesh('ramrod_tail_ferrule', tailFerruleGeo, matBrass));
    animGroup.add(tailFerrule);
    tailFerruleGeo.dispose();

    if (tailAttachment === 'sponge_swab') {
        const rSwab = L.rHead * 0.78;
        const swabCenterY = L.tailBaseY - 0.145 * S;
        const swabCoreGeo = makeLatheProfile([
            [0, swabCenterY - 0.105 * S],
            [rSwab * 0.68, swabCenterY - 0.105 * S],
            [rSwab * 0.96, swabCenterY - 0.060 * S],
            [rSwab * 1.02, swabCenterY],
            [rSwab * 0.92, swabCenterY + 0.065 * S],
            [L.rShaft * 1.25, L.tailBaseY - 0.045 * S],
            [0, L.tailBaseY - 0.045 * S]
        ], segHi, null, 45);
        const swabCore = markNamedPart(makeMesh('ramrod_sponge_swab', swabCoreGeo, matWool));
        animGroup.add(swabCore);
        swabCoreGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const tuftGeo = makeSmoothBlob(rSwab * 0.42, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleY: 1.35, seed: 41 + i * 7 });
            const tuft = makeMesh(`swab_wool_tuft_${i}`, tuftGeo, matWool);
            tuft.position.set(Math.cos(ang) * rSwab * 0.62, swabCenterY + (i % 2 === 0 ? 0.018 * S : -0.022 * S), Math.sin(ang) * rSwab * 0.62);
            animGroup.add(tuft);
            tuftGeo.dispose();
        }

        const cinchGeo = makeCollarGeo(rSwab * 0.85, rSwab * 1.05, 0.022 * S);
        const cinchBand = makeMesh('swab_cinch_band', cinchGeo, matLeather);
        cinchBand.position.set(0, L.tailBaseY - 0.072 * S, 0);
        animGroup.add(cinchBand);
        cinchGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, swabCenterY - 0.122 * S],
            [rSwab * 0.44, swabCenterY - 0.118 * S],
            [rSwab * 0.56, swabCenterY - 0.098 * S],
            [0, swabCenterY - 0.098 * S]
        ], segMed, null, 32), 0.12);
        const swabCap = makeMesh('swab_end_cap', capGeo, matBrass);
        animGroup.add(swabCap);
        capGeo.dispose();
    } else if (tailAttachment === 'worm_extractor') {
        const wormTopY = L.tailBaseY - 0.048 * S;
        const wormLen = 0.22 * S;
        const rWorm = L.rHead * 0.46;
        const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, wormTopY - 0.042 * S],
            [L.rShaft * 1.15, wormTopY - 0.036 * S],
            [L.rShaft * 1.38, wormTopY],
            [0, wormTopY]
        ], segMed, null, 32), 0.12);
        const wormHub = markNamedPart(makeMesh('worm_extractor_hub', hubGeo, matIron));
        animGroup.add(wormHub);
        hubGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const phase = k * Math.PI;
            const pts = [];
            const rads = [];
            const steps = 14;
            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const ang = phase + t * Math.PI * 2.6;
                const rad = rWorm * (0.38 + 0.62 * Math.sin(t * Math.PI * 0.82));
                pts.push([Math.cos(ang) * rad, wormTopY - 0.020 * S - t * wormLen, Math.sin(ang) * rad]);
                rads.push(0.011 * S * (1 - t * 0.68));
            }
            const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, rads, 22, 8, { profile: 'round' }), 0.14);
            const tine = markNamedPart(makeMesh(`worm_extractor_tine_${k}`, tineGeo, matIron));
            animGroup.add(tine);
            tineGeo.dispose();
        }

        const guideGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, wormTopY - wormLen * 0.68],
            [0.012 * S, wormTopY - 0.030 * S],
            [0, wormTopY - 0.030 * S]
        ], 10, null, 28), 0.12);
        const guideSpike = makeMesh('worm_center_spike', guideGeo, matBrass);
        animGroup.add(guideSpike);
        guideGeo.dispose();
    } else {
        const buttTopY = L.tailBaseY - 0.045 * S;
        const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, buttTopY - 0.115 * S],
            [L.rShaft * 0.45, buttTopY - 0.095 * S],
            [L.rHead * 0.64, buttTopY - 0.055 * S],
            [L.rHead * 0.72, buttTopY - 0.025 * S],
            [L.rShaft * 1.38, buttTopY],
            [0, buttTopY]
        ], segHi, null, 32), 0.14);
        const buttPommel = markNamedPart(makeMesh('ramrod_iron_buttcap', pommelGeo, matIron));
        animGroup.add(buttPommel);
        pommelGeo.dispose();

        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [L.rShaft * 0.75, -0.075 * S],
            [L.rHead * 0.78, -0.045 * S],
            [L.rHead * 0.66, -0.008 * S],
            [L.rShaft * 0.75, 0.004 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const flange = makeMesh(`buttcap_flange_${i}`, flangeGeo, matBrass);
            flange.position.set(0, buttTopY - 0.008 * S, 0);
            flange.rotation.y = i * Math.PI * 0.5;
            animGroup.add(flange);
        }
        flangeGeo.dispose();
    }

    // 9. Standard Sockets & Physics Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_ramrod_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(rammerDrum, { name: 'col_ramrod_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}