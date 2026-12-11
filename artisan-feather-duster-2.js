// Asset: artisan_feather_duster | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi handheld feather duster with turned wood handle, spiral leather grip, scalloped brass ferrule, 3-tier sculpted feather plume, charm core & skinned wrist loop.
// Rig: handheld_showcase | Pivot: grip-center ([0,0,0]) | Tip: +Y | Sockets: grip, tip_fx

export const meta = {
    id: 'artisan_feather_duster',
    name: 'Artisan Feather Duster',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'cleaning_tool', 'energy_core'],
    sceneTags: ['duster', 'feather_duster', 'cleaning', 'tool', 'handheld', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        plumeStyle: { type: 'select', group: 'style', default: 'ostrich_cream', options: ['ostrich_cream', 'peacock_royal', 'pastel_vinyl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.28, max: 0.62, step: 0.04 },
        plumeFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasWristLoop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Ostrich Duster', values: { plumeStyle: 'ostrich_cream', accentColor: '', handleLength: 0.42, plumeFullness: 1.0, hasWristLoop: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desk Mini Duster', values: { plumeStyle: 'pastel_vinyl', accentColor: '', handleLength: 0.28, plumeFullness: 0.80, hasWristLoop: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Manor Duster', values: { plumeStyle: 'peacock_royal', accentColor: '', handleLength: 0.62, plumeFullness: 1.30, hasWristLoop: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Static Duster', values: { plumeStyle: 'peacock_royal', accentColor: '#00E5FF', handleLength: 0.46, plumeFullness: 1.10, hasWristLoop: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Boutique Plume Duster', values: { plumeStyle: 'pastel_vinyl', accentColor: '#FF9E2C', handleLength: 0.34, plumeFullness: 1.25, hasWristLoop: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vintage_brass_dustpan', 'wooden_sweeping_broom', 'cozy_cleaning_bucket', 'artisan_hand_whisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeFeatherGeo, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const plumeStyle = pick(options.plumeStyle, ['ostrich_cream', 'peacock_royal', 'pastel_vinyl'], 'ostrich_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.28, 0.62, 0.42);
    const plumeFullness = clamp(options.plumeFullness, 0.75, 1.30, 1.0);
    const hasWristLoop = options.hasWristLoop !== undefined ? Boolean(options.hasWristLoop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ plumeStyle, accentColor, handleLength, plumeFullness, hasWristLoop, nightMode, scale: S });

    const rarityMap = { ostrich_cream: 'rare', pastel_vinyl: 'epic', peacock_royal: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[plumeStyle] || 'rare' });

    const PALETTES = {
        ostrich_cream: { wood: '#9C6B3F', leather: '#5A3A22', brass: '#D4A24C', plumeMain: '#FFF6E5', plumeTip: '#E2C285', plumeCore: '#C9B296', glow: '#FF9E2C' },
        peacock_royal: { wood: '#6E4726', leather: '#3A2838', brass: '#D4A24C', plumeMain: '#2F6FD6', plumeTip: '#3B8C5A', plumeCore: '#1D427A', glow: '#00E5FF' },
        pastel_vinyl: { wood: '#B88454', leather: '#6B4834', brass: '#DFB66A', plumeMain: '#FFE3EC', plumeTip: '#FF8A80', plumeCore: '#E8B6C8', glow: '#FF3B6B' }
    };
    const pal = PALETTES[plumeStyle] || PALETTES.ostrich_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const handleBotY = -0.145 * S;
    const ferruleBotY = (handleLength - 0.12) * S;
    const ferruleH = 0.082 * S;
    const ferruleTopY = ferruleBotY + ferruleH;
    const plumeLen = 0.29 * plumeFullness * S;

    const L = strictLayout({
        S,
        handleBotY,
        pommelY: handleBotY + 0.022 * S,
        gripStartY: -0.095 * S,
        gripEndY: 0.088 * S,
        rGrip: 0.024 * S,
        rShaft: 0.017 * S,
        rPommel: 0.032 * S,
        ferruleBotY,
        ferruleH,
        ferruleTopY,
        ferruleMidY: ferruleBotY + ferruleH * 0.5,
        rFerruleBot: 0.024 * S,
        rFerruleTop: 0.044 * S,
        rCollarFlange: 0.058 * S,
        rRivet: 0.0075 * S,
        sealD: 0.038 * S,
        plumeBaseY: ferruleTopY - 0.014 * S,
        plumeLen,
        plumeFullness,
        plumeTipY: ferruleTopY - 0.014 * S + plumeLen * 1.04
    });

    const matWood = makeMat('mat_duster_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_duster_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_duster_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90 });
    const matPlumeMain = makeMat('mat_duster_plume_main', 'cloth_accent', { color: pal.plumeMain, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPlumeTip = makeMat('mat_duster_plume_tip', 'primary_surface', { color: pal.plumeTip, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold' });
    const matPlumeCore = makeMat('mat_duster_plume_core', 'cloth_accent', { color: pal.plumeCore, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matCharm = makeMat('mat_duster_charm', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.plumeStyle] || PALETTES.ostrich_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duster_wood) matByName.mat_duster_wood.color.set(p.wood);
        if (matByName.mat_duster_leather) matByName.mat_duster_leather.color.set(p.leather);
        if (matByName.mat_duster_brass) matByName.mat_duster_brass.color.set(p.brass);
        if (matByName.mat_duster_plume_main) matByName.mat_duster_plume_main.color.set(p.plumeMain);
        if (matByName.mat_duster_plume_tip) matByName.mat_duster_plume_tip.color.set(p.plumeTip);
        if (matByName.mat_duster_plume_core) matByName.mat_duster_plume_core.color.set(p.plumeCore);
        if (matByName.mat_duster_charm) {
            matByName.mat_duster_charm.color.set(g);
            setDayEmissive(matByName.mat_duster_charm, g, 0.28);
            setNightEmissive(matByName.mat_duster_charm, g, 1.45);
        }
    });

    // 1. Turned ergonomic wooden handle (watertight lathe)
    const handleGeo = makeLatheProfile([
        [0, L.handleBotY + 0.015 * S],
        [L.rGrip * 0.92, L.handleBotY + 0.025 * S],
        [L.rGrip * 1.06, -0.085 * S],
        [L.rGrip * 0.94, -0.025 * S],
        [L.rGrip * 1.08, 0.035 * S],
        [L.rGrip * 0.92, 0.095 * S],
        [L.rShaft * 1.06, 0.125 * S],
        [L.rShaft * 0.96, L.ferruleBotY - 0.018 * S],
        [L.rFerruleBot * 0.88, L.ferruleBotY + 0.012 * S],
        [0, L.ferruleBotY + 0.012 * S]
    ], 18);
    const handleMesh = markNamedPart(makeMesh('duster_wood_handle', handleGeo, matWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Spiral leather grip wrap around [0, 0, 0]
    const gripWrapGeo = wrapRibbonOnSurface((y) => {
        const t = (y - L.gripStartY) / (L.gripEndY - L.gripStartY);
        return L.rGrip * (0.96 + 0.10 * Math.sin(t * Math.PI));
    }, L.gripStartY, L.gripEndY, {
        turns: 4.5, samples: 44, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('duster_grip_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // Turned brass grip bolster rings
    const ringProfile = (yCenter, rOuter) => makeLatheProfile([
        [0, yCenter - 0.010 * S],
        [rOuter * 0.86, yCenter - 0.010 * S],
        [rOuter, yCenter],
        [rOuter * 0.86, yCenter + 0.010 * S],
        [0, yCenter + 0.010 * S]
    ], 16);
    const bolsterBotGeo = ringProfile(L.gripStartY - 0.004 * S, L.rGrip * 1.18);
    animGroup.add(makeMesh('duster_bolster_bot', bolsterBotGeo, matBrass));
    bolsterBotGeo.dispose();
    const bolsterTopGeo = ringProfile(L.gripEndY + 0.006 * S, L.rGrip * 1.16);
    animGroup.add(makeMesh('duster_bolster_top', bolsterTopGeo, matBrass));
    bolsterTopGeo.dispose();

    // Sculpted brass pommel cap
    const pommelGeo = makeLatheProfile([
        [0, L.handleBotY - 0.012 * S],
        [L.rPommel * 0.65, L.handleBotY - 0.006 * S],
        [L.rPommel, L.handleBotY + 0.012 * S],
        [L.rPommel * 0.88, L.handleBotY + 0.032 * S],
        [L.rGrip * 0.92, L.handleBotY + 0.042 * S],
        [0, L.handleBotY + 0.042 * S]
    ], 18);
    const pommelMesh = markNamedPart(makeMesh('duster_pommel_cap', pommelGeo, matBrass));
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    // 2. Sculpted brass ferrule & scalloped collar wings
    const ferruleGeo = makeLatheProfile([
        [0, L.ferruleBotY - 0.006 * S],
        [L.rFerruleBot * 0.92, L.ferruleBotY - 0.006 * S],
        [L.rFerruleBot * 1.12, L.ferruleBotY + 0.010 * S],
        [L.rFerruleBot * 1.05, L.ferruleBotY + 0.024 * S],
        [L.rFerruleTop * 0.88, L.ferruleBotY + 0.052 * S],
        [L.rFerruleTop * 1.08, L.ferruleTopY - 0.012 * S],
        [L.rFerruleTop * 1.02, L.ferruleTopY + 0.004 * S],
        [0, L.ferruleTopY + 0.004 * S]
    ], 20);
    const ferruleMesh = markNamedPart(makeMesh('duster_brass_ferrule', ferruleGeo, matBrass));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    // Ornamental scalloped brass collar flange (beveled extrude along Y)
    const collarPts = [];
    const lobes = 8;
    for (let i = 0; i < lobes * 2; i++) {
        const ang = (i / (lobes * 2)) * Math.PI * 2;
        const rLobe = i % 2 === 0 ? L.rCollarFlange : L.rFerruleTop * 0.94;
        collarPts.push([Math.cos(ang) * rLobe, Math.sin(ang) * rLobe]);
    }
    const collarFlangeGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(collarPts, 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }),
        0.14
    );
    const collarFlange = markNamedPart(makeMesh('duster_collar_flange', collarFlangeGeo, matBrass));
    collarFlange.position.set(0, L.ferruleTopY - 0.016 * S, 0);
    animGroup.add(collarFlange);
    collarFlangeGeo.dispose();

    // Chunky 1.6x domed brass rivets around ferrule
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rRivetRing = L.rFerruleTop * 0.92;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`ferrule_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.sin(ang) * rRivetRing, L.ferruleMidY + 0.008 * S, Math.cos(ang) * rRivetRing);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Front (+Z) static-spark charm bezel + core_pivot gem
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const frontBezel = markNamedPart(makeMesh('duster_charm_bezel', bezelGeo, matBrass));
    frontBezel.position.set(0, L.ferruleMidY + 0.004 * S, L.rFerruleTop * 0.86);
    animGroup.add(frontBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ferruleMidY + 0.004 * S, L.rFerruleTop * 0.86 + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.16);
    corePivot.add(makeMesh('duster_charm_gem', gemGeo, matCharm, false));
    gemGeo.dispose();

    // Back (-Z) artisan medallion plaque + circular 256px canvas decal (back_34 polish)
    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sealD, L.sealD, 0.016 * S, 0.006 * S, 2, 2.5), 0.10);
    const rearBadge = markNamedPart(makeMesh('duster_rear_badge', badgeGeo, matBrass));
    rearBadge.position.set(0, L.ferruleMidY + 0.004 * S, -(L.rFerruleTop * 0.84));
    animGroup.add(rearBadge);
    badgeGeo.dispose();

    const sealMat = makeCanvasDecal('mat_duster_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.leather;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.plumeMain;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.quadraticCurveTo(w * 0.68, h * 0.48, w * 0.5, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.32, h * 0.48, w * 0.5, h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('A·D', w * 0.5, h * 0.57, w * 0.52);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('duster_rear_seal_decal', rearBadge, sealMat, [L.sealD * 0.84, L.sealD * 0.84], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Sculpted 3-tier lush feather plume + dense inner core
    const plumeCoreGeo = makeLatheProfile([
        [0, L.plumeBaseY - 0.010 * S],
        [L.rFerruleTop * 0.82, L.plumeBaseY + 0.008 * S],
        [0.068 * plumeFullness * S, L.plumeBaseY + L.plumeLen * 0.28],
        [0.074 * plumeFullness * S, L.plumeBaseY + L.plumeLen * 0.56],
        [0.048 * plumeFullness * S, L.plumeBaseY + L.plumeLen * 0.80],
        [0, L.plumeBaseY + L.plumeLen * 0.90]
    ], 16);
    const plumeCore = markNamedPart(makeMesh('duster_plume_core', plumeCoreGeo, matPlumeCore));
    animGroup.add(plumeCore);
    plumeCoreGeo.dispose();

    const plumeTiers = [
        {
            name: 'outer', count: 10, yOff: 0.006 * S, rRing: 0.026 * S,
            len: L.plumeLen * 0.92, width: 0.072 * plumeFullness * S, thick: 0.018 * S,
            tiltDeg: 40, droop: 0.048 * S, azOffset: 0.0, matPrimary: matPlumeMain, matAlt: matPlumeTip
        },
        {
            name: 'mid', count: 9, yOff: 0.022 * S, rRing: 0.020 * S,
            len: L.plumeLen * 0.98, width: 0.068 * plumeFullness * S, thick: 0.017 * S,
            tiltDeg: 24, droop: 0.036 * S, azOffset: Math.PI / 9, matPrimary: matPlumeTip, matAlt: matPlumeMain
        },
        {
            name: 'crown', count: 6, yOff: 0.038 * S, rRing: 0.012 * S,
            len: L.plumeLen * 1.02, width: 0.062 * plumeFullness * S, thick: 0.016 * S,
            tiltDeg: 10, droop: 0.020 * S, azOffset: Math.PI / 6, matPrimary: matPlumeMain, matAlt: matPlumeTip
        }
    ];

    for (const tier of plumeTiers) {
        for (let i = 0; i < tier.count; i++) {
            const jitterAz = (rand() - 0.5) * 0.14;
            const jitterTilt = (rand() - 0.5) * 5.0;
            const jitterLen = 0.94 + rand() * 0.12;
            const theta = (i / tier.count) * Math.PI * 2 + tier.azOffset + jitterAz;
            const side = i % 2 === 0 ? 'l' : 'r';
            const fGeo = makeFeatherGeo(tier.len * jitterLen, tier.width, tier.thick, {
                segL: 5, ringPts: 6, droop: tier.droop, curveX: (side === 'l' ? 1 : -1) * 0.012 * S,
                side, asymmetry: 0.24, tipSharpness: 0.72, style: 'avian_organic'
            });
            const fMat = i % 2 === 0 ? tier.matPrimary : tier.matAlt;
            const fMesh = makeMesh(`duster_feather_${tier.name}_${i}`, fGeo, fMat);
            fMesh.rotation.order = 'YXZ';
            const tiltRad = THREE.MathUtils.degToRad(tier.tiltDeg + jitterTilt);
            fMesh.rotation.set(-(Math.PI * 0.5 - tiltRad), theta, (rand() - 0.5) * 0.18);
            fMesh.position.set(
                Math.sin(theta) * tier.rRing,
                L.plumeBaseY + tier.yOff,
                Math.cos(theta) * tier.rRing
            );
            animGroup.add(fMesh);
            fGeo.dispose();
        }
    }

    // 4. Optional hanging leather wrist loop (structure knob)
    if (hasWristLoop) {
        const eyeletGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const eyelet = markNamedPart(makeMesh('duster_pommel_eyelet', eyeletGeo, matBrass));
        eyelet.position.set(0, L.handleBotY - 0.016 * S, 0);
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.handleBotY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const wristStrap = makeSkinnedTube('duster_wrist_strap', [
            [0, 0, 0],
            [0.010 * S, -0.055 * S, -0.008 * S],
            [0.014 * S, -0.115 * S, -0.014 * S],
            [0.004 * S, -0.135 * S, -0.008 * S]
        ], [0.009 * S, 0.013 * S, 0.012 * S, 0.007 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.32
        });
        for (const b of wristStrap.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.plumeTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_duster_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}