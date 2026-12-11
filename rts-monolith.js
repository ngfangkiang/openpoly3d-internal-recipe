// Asset: rts_monolith | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS Energy Monolith with 360-degree emitter crown, levitating prism core, and optional field capacitor pylons.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot, ring_outer_pivot, core_pivot).

export const meta = {
    id: 'rts_monolith',
    name: 'RTS Energy Monolith',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'energy_pylon', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'monolith', 'obelisk', 'turret', 'pylon', 'tower', 'sci_fi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'titanium_amber', 'crimson_dominion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.2, max: 6.8, step: 0.4 },
        hasFieldPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Prism Monolith', values: { colorway: 'obsidian_cyan', accentColor: '', spireHeight: 5.4, hasFieldPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Obelisk', values: { colorway: 'obsidian_cyan', accentColor: '', spireHeight: 4.2, hasFieldPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Spire', values: { colorway: 'titanium_amber', accentColor: '', spireHeight: 6.8, hasFieldPylons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Crimson Overcharge', values: { colorway: 'crimson_dominion', accentColor: '#FF3B6B', spireHeight: 5.8, hasFieldPylons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Vanguard Relay', values: { colorway: 'titanium_amber', accentColor: '#00E5FF', spireHeight: 6.2, hasFieldPylons: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_center', 'rts_resource_harvester', 'rts_shield_generator', 'rts_perimeter_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'titanium_amber', 'crimson_dominion'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 4.2, 6.8, 5.4);
    const hasFieldPylons = options.hasFieldPylons !== undefined ? Boolean(options.hasFieldPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, hasFieldPylons, nightMode, scale: S });

    const roleProfile = K.inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            armor: '#3D4654',
            frame: '#262C36',
            foundation: '#5C6470',
            metal: '#B4C0CE',
            energy: '#00E5FF',
            badgeBg: '#1D2430'
        },
        titanium_amber: {
            armor: '#D2D8E0',
            frame: '#3A424E',
            foundation: '#6B727E',
            metal: '#D4A24C',
            energy: '#FF9E2C',
            badgeBg: '#2A313C'
        },
        crimson_dominion: {
            armor: '#4A3138',
            frame: '#241D22',
            foundation: '#59535A',
            metal: '#C29A52',
            energy: '#FF3B6B',
            badgeBg: '#2B1920'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const energyHex = resolveHex(accentColor, pal.energy);

    const totalH = spireHeight * S;
    const plinthH = 0.28 * S;
    const tierH = 0.24 * S;
    const baseTopY = plinthH + tierH - 0.02 * S;
    const crownReserveH = 1.48 * S;
    const shaftTotalH = Math.max(2.1 * S, totalH - baseTopY - crownReserveH);
    const lowerH = shaftTotalH * 0.54;
    const collarH = 0.24 * S;
    const upperH = shaftTotalH - lowerH;

    const L = strictLayout({
        S,
        totalH,
        rPlinth: 2.05 * S,
        plinthH,
        rTier: 1.66 * S,
        tierH,
        baseTopY,
        lowerW: 1.48 * S,
        lowerD: 1.48 * S,
        lowerH,
        lowerTaper: 0.78,
        collarH,
        rCollar: 0.88 * S,
        upperW: 1.12 * S,
        upperD: 1.12 * S,
        upperH,
        upperTaper: 0.74,
        yawPivotY: baseTopY + lowerH + upperH - 0.04 * S,
        slewH: 0.22 * S,
        prongH: 1.18 * S,
        prongSpanX: 0.56 * S,
        coreLocalY: 0.72 * S,
        rRing: 0.42 * S,
        rPrism: 0.20 * S,
        prismH: 0.68 * S,
        pitchLocalY: 0.72 * S,
        recoilLocalZ: 0.36 * S,
        muzzleLocalZ: 0.38 * S,
        crownTopLocalY: 1.38 * S,
        rPylonOrbit: 1.44 * S,
        hasFieldPylons
    });

    const matArmor = makeMat('mat_monolith_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_monolith_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.62,
        metalness: 0.18,
        microKind: 'carbon_weave'
    });
    const matFoundation = makeMat('mat_monolith_foundation', 'stone_mineral', {
        color: pal.foundation,
        roughness: 0.88,
        metalness: 0.02
    });
    const matMetal = makeMat('mat_monolith_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_monolith_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.22,
        transparent: true,
        opacity: 0.40,
        depthWrite: false
    });
    const matEnergy = makeMat('mat_monolith_energy', 'emissive_core', {
        color: energyHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: energyHex,
        emissiveIntensity: nightMode ? 1.85 : 0.55,
        dayEmissive: energyHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: energyHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matEnergy, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const eHex = rHex(applied.accentColor, p.energy);
        if (matByName.mat_monolith_armor) matByName.mat_monolith_armor.color.set(p.armor);
        if (matByName.mat_monolith_frame) matByName.mat_monolith_frame.color.set(p.frame);
        if (matByName.mat_monolith_foundation) matByName.mat_monolith_foundation.color.set(p.foundation);
        if (matByName.mat_monolith_metal) matByName.mat_monolith_metal.color.set(p.metal);
        if (matByName.mat_monolith_energy) {
            matByName.mat_monolith_energy.color.set(eHex);
            setDayEmissive(matByName.mat_monolith_energy, eHex, 0.55);
            setNightEmissive(matByName.mat_monolith_energy, eHex, 1.85);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (Math.PI / 8) + (i * Math.PI) / 4;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthBase = markNamedPart(makeMesh('monolith_plinth_base', plinthBaseGeo, matFoundation));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rTier), L.tierH, 0.035 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const plinthTier = markNamedPart(makeMesh('monolith_plinth_tier', plinthTierGeo, matFrame));
    plinthTier.position.set(0, L.plinthH + L.tierH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTier);

    const lowerShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.09 * S, 2, 2.35, L.lowerTaper));
    const lowerShaft = markNamedPart(makeMesh('monolith_lower_shaft', lowerShaftGeo, matArmor));
    lowerShaft.position.set(0, L.baseTopY + L.lowerH * 0.5 - 0.02 * S, 0);
    animGroup.add(lowerShaft);

    const midCollarY = L.baseTopY + L.lowerH - 0.02 * S;
    const midCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rCollar), L.collarH, 0.03 * S, { axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2 }));
    const midCollar = markNamedPart(makeMesh('monolith_mid_collar', midCollarGeo, matMetal));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);

    const rivetGeo = makeRoundedBox(0.09 * S, 0.09 * S, 0.06 * S, 0.02 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const rNode = L.rCollar * 0.92;
        const rv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matFrame);
        rv.position.set(Math.sin(a) * rNode, midCollarY, Math.cos(a) * rNode);
        rv.rotation.y = a;
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const upperShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.08 * S, 2, 2.35, L.upperTaper));
    const upperShaft = markNamedPart(makeMesh('monolith_upper_shaft', upperShaftGeo, matArmor));
    upperShaft.position.set(0, midCollarY + L.upperH * 0.5, 0);
    animGroup.add(upperShaft);

    const buttressPts = [
        [0, 0],
        [0.54 * S, 0],
        [0.44 * S, 0.34 * S],
        [0.18 * S, L.lowerH * 0.84],
        [0, L.lowerH * 0.88]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.24 * S, 0.028 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    for (const [bi, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, -Math.PI * 0.5]]) {
        const bx = Math.sin(ang) * (L.lowerW * 0.44);
        const bz = Math.cos(ang) * (L.lowerD * 0.44);
        const fin = makeMesh(`monolith_buttress_${bi}`, buttressGeo, matFrame);
        fin.position.set(bx, L.baseTopY - 0.02 * S, bz);
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    buttressGeo.dispose();

    const stripTopY = midCollarY + L.upperH - 0.14 * S;
    const stripBotY = midCollarY + L.collarH * 0.5 + 0.04 * S;
    for (let i = 0; i < 4; i++) {
        const a = (Math.PI / 4) + (i * Math.PI) / 2;
        const rBot = L.upperW * 0.61;
        const rTop = L.upperW * L.upperTaper * 0.61;
        makeStrutBetween(
            `upper_conduit_rail_${i + 1}`,
            [Math.sin(a) * rBot, stripBotY, Math.cos(a) * rBot],
            [Math.sin(a) * rTop, stripTopY, Math.cos(a) * rTop],
            [0.068 * S, 0.056 * S],
            matFrame,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
        );
        makeStrutBetween(
            `upper_energy_strip_${i + 1}`,
            [Math.sin(a) * (rBot + 0.036 * S), stripBotY + 0.06 * S, Math.cos(a) * (rBot + 0.036 * S)],
            [Math.sin(a) * (rTop + 0.034 * S), stripTopY - 0.06 * S, Math.cos(a) * (rTop + 0.034 * S)],
            [0.024 * S, 0.020 * S],
            matEnergy,
            { parent: animGroup, embed: 0.01 * S, radialSeg: 6, shadow: false }
        );
    }

    const hatchH = 0.88 * S;
    const hatchW = 0.72 * S;
    const hatchD = 0.22 * S;
    const hatchRecess = 0.10 * S;
    const hatchBotY = L.baseTopY + 0.16 * S;
    const zWallHatch = L.lowerD * 0.5 * (1 - (1 - L.lowerTaper) * ((hatchBotY - (L.baseTopY - 0.02 * S)) / L.lowerH));
    const hatchCenterZ = zWallHatch + hatchD * 0.5 - (hatchD - hatchRecess) + 0.03 * S;
    const frontHatch = markNamedPart(makeMesh('monolith_front_hatch', makeRecessedPanel(hatchW, hatchH, hatchD, 0.09 * S, hatchRecess, 0.02 * S), matMetal));
    frontHatch.position.set(0, hatchBotY + hatchH * 0.5, hatchCenterZ);
    animGroup.add(frontHatch);

    const hatchBacking = makeMesh('monolith_hatch_backing', makeRoundedBox(hatchW + 0.08 * S, hatchH + 0.08 * S, 0.16 * S, 0.03 * S, 1, 2.4), matFrame);
    hatchBacking.position.set(0, hatchBotY + hatchH * 0.5, zWallHatch - 0.02 * S);
    animGroup.add(hatchBacking);

    const hatchDecalMat = makeCanvasDecal('mat_monolith_hatch_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: pal.badgeBg, primaryColor: pal.metal, accentColor: energyHex });
        ctx2d.fillStyle = energyHex;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MONOLITH-01', w * 0.5, h * 0.86, w * 0.84);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.20, dayEmissive: energyHex, dayEmissiveIntensity: 0.18, nightEmissive: energyHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    mountSurfaceDecal('monolith_hatch_badge', frontHatch, hatchDecalMat, [hatchW * 0.68, hatchH * 0.68], { face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup });

    const ventW = 0.78 * S;
    const ventH = 0.82 * S;
    const ventD = 0.22 * S;
    const rearVent = markNamedPart(makeMesh('monolith_rear_radiator', makeRecessedPanel(ventW, ventH, ventD, 0.09 * S, 0.11 * S, 0.02 * S, { upAxis: '-z' }), matFrame));
    rearVent.position.set(0, hatchBotY + ventH * 0.5 + 0.04 * S, -(zWallHatch + 0.04 * S));
    animGroup.add(rearVent);

    const finGeo = makeRoundedBox(ventW * 0.72, 0.055 * S, 0.12 * S, 0.015 * S, 1, 2.4);
    for (let fi = 0; fi < 4; fi++) {
        const fy = hatchBotY + 0.20 * S + fi * 0.16 * S;
        const vFin = makeMesh(`rear_louver_${fi + 1}`, finGeo, matMetal);
        vFin.position.set(0, fy, -(zWallHatch + 0.05 * S));
        vFin.rotation.x = 0.32;
        animGroup.add(vFin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        const cablePts = [
            [sx * 0.30 * S, L.baseTopY - 0.02 * S, -(L.rTier * 0.72)],
            [sx * 0.30 * S, L.baseTopY + 0.22 * S, -(L.rTier * 0.68)],
            [sx * 0.26 * S, hatchBotY + 0.26 * S, -(zWallHatch + 0.02 * S)]
        ];
        const cable = makeMesh(`rear_power_cable_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(cablePts, [0.055 * S, 0.048 * S, 0.045 * S], 10, 8), matMetal);
        animGroup.add(cable);
    }

    const sidePlaqueDecal = makeCanvasDecal('mat_monolith_side_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.badgeBg, primaryColor: pal.metal, accentColor: energyHex });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });
    const plaqueY = L.baseTopY + L.lowerH * 0.56;
    const xWallPlaque = L.lowerW * 0.5 * (1 - (1 - L.lowerTaper) * ((plaqueY - (L.baseTopY - 0.02 * S)) / L.lowerH));
    const plaqueGeo = makeRoundedBox(0.10 * S, 0.52 * S, 0.52 * S, 0.02 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const plaque = makeMesh(`monolith_side_plaque_${sideTag}`, plaqueGeo, matFrame);
        plaque.position.set(sx * (xWallPlaque + 0.02 * S), plaqueY, 0);
        animGroup.add(plaque);
        mountSurfaceDecal(`monolith_side_insignia_${sideTag}`, plaque, sidePlaqueDecal, [0.40 * S, 0.40 * S], { face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, parent: animGroup });
    }
    plaqueGeo.dispose();

    const telemX = -1.06 * S;
    const telemZ = 0.92 * S;
    const telemBox = markNamedPart(makeMesh('monolith_telemetry_box', makeRecessedPanel(0.42 * S, 0.54 * S, 0.34 * S, 0.05 * S, 0.06 * S, 0.02 * S), matFrame));
    telemBox.position.set(telemX, L.baseTopY + 0.25 * S, telemZ);
    telemBox.rotation.y = -Math.PI * 0.22;
    animGroup.add(telemBox);

    const mastTopY = Math.min(L.yawPivotY - 0.42 * S, L.baseTopY + 1.52 * S);
    makeStrutBetween('telemetry_mast', [telemX - 0.08 * S, L.baseTopY + 0.48 * S, telemZ - 0.04 * S], [telemX - 0.08 * S, mastTopY, telemZ - 0.04 * S], [0.036 * S, 0.024 * S], matMetal, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 });
    const dishGeo = makeLatheProfile([[0, 0], [0.05 * S, 0], [0.22 * S, 0.08 * S], [0.20 * S, 0.11 * S], [0.04 * S, 0.04 * S], [0, 0.04 * S]], 12);
    const dishMesh = makeMesh('telemetry_dish', dishGeo, matMetal);
    dishMesh.position.set(telemX - 0.08 * S, mastTopY - 0.04 * S, telemZ - 0.04 * S);
    dishMesh.rotation.set(0.65, -0.45, 0);
    animGroup.add(dishMesh);
    const beaconTip = makeMesh('telemetry_beacon', makeRoundedBox(0.07 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.4), matEnergy, false);
    beaconTip.position.set(telemX - 0.08 * S, mastTopY + 0.04 * S, telemZ - 0.04 * S);
    animGroup.add(beaconTip);

    const tankX = 1.04 * S;
    const tankZ = -0.88 * S;
    const tankH = 0.86 * S;
    const tankGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.26 * S, 0.08 * S], [0.26 * S, tankH - 0.10 * S], [0.20 * S, tankH], [0, tankH]], 14);
    const coolantTank = markNamedPart(makeMesh('monolith_coolant_tank', tankGeo, matMetal));
    coolantTank.position.set(tankX, L.baseTopY - 0.02 * S, tankZ);
    animGroup.add(coolantTank);
    makeStrutBetween('coolant_pipe_upper', [tankX, L.baseTopY + tankH * 0.72, tankZ], [L.lowerW * 0.36, L.baseTopY + tankH * 0.68, -L.lowerD * 0.36], 0.042 * S, matFrame, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
    makeStrutBetween('coolant_pipe_lower', [tankX, L.baseTopY + tankH * 0.28, tankZ], [L.lowerW * 0.38, L.baseTopY + tankH * 0.26, -L.lowerD * 0.38], 0.042 * S, matFrame, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });

    if (L.hasFieldPylons) {
        const pylonH = Math.min(L.lowerH * 0.86, L.yawPivotY - L.baseTopY - 0.55 * S);
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, pylonH, 0.42 * S, 0.05 * S, 2, 2.4, 0.74));
        const capGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.18 * S, 0.10 * S], [0.12 * S, 0.16 * S], [0, 0.16 * S]], 10);
        const orbGeo = makeFaceted(makeLatheProfile([[0, 0], [0.10 * S, 0.10 * S], [0, 0.20 * S]], 8));
        for (let pi = 0; pi < 4; pi++) {
            const ang = (Math.PI / 4) + (pi * Math.PI) / 2;
            const px = Math.sin(ang) * L.rPylonOrbit;
            const pz = Math.cos(ang) * L.rPylonOrbit;
            const pylon = makeMesh(`field_pylon_${pi + 1}`, pylonGeo, matArmor);
            pylon.position.set(px, L.plinthH + pylonH * 0.5 - 0.02 * S, pz);
            pylon.rotation.y = ang;
            const cap = makeMesh(`field_pylon_cap_${pi + 1}`, capGeo, matMetal);
            cap.position.set(px, L.plinthH + pylonH - 0.04 * S, pz);
            const orb = makeMesh(`field_pylon_orb_${pi + 1}`, orbGeo, matEnergy, false);
            orb.position.set(px, L.plinthH + pylonH + 0.10 * S, pz);
            animGroup.add(pylon, cap, orb);
            makeStrutBetween(
                `field_pylon_bridge_${pi + 1}`,
                [px * 0.92, L.plinthH + pylonH * 0.48, pz * 0.92],
                [Math.sin(ang) * (L.lowerW * 0.45), L.baseTopY + pylonH * 0.42, Math.cos(ang) * (L.lowerD * 0.45)],
                0.052 * S,
                matFrame,
                { parent: animGroup, embed: 0.035 * S, radialSeg: 8 }
            );
        }
        pylonGeo.dispose();
        capGeo.dispose();
        orbGeo.dispose();
    }

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, 0],
        [0.64 * S, 0],
        [0.68 * S, 0.07 * S],
        [0.62 * S, L.slewH],
        [0, L.slewH]
    ], 16);
    const slewRing = markNamedPart(makeMesh('monolith_slew_ring', slewRingGeo, matMetal));
    turretYawPivot.add(slewRing);

    const crownDeck = makeMesh('monolith_crown_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.18 * S, 0.78 * S, 0.04 * S, 2, 2.4)), matFrame);
    crownDeck.position.set(0, L.slewH + 0.06 * S, 0);
    turretYawPivot.add(crownDeck);

    const prongPts = [
        [-0.24 * S, 0],
        [0.24 * S, 0],
        [0.30 * S, 0.36 * S],
        [0.16 * S, L.prongH],
        [-0.08 * S, L.prongH * 0.94],
        [-0.26 * S, 0.42 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const coilGeo = makeRoundedBox(0.06 * S, 0.56 * S, 0.12 * S, 0.015 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const prong = markNamedPart(makeMesh(`emitter_prong_${tag}`, prongGeo, matArmor));
        prong.position.set(sx * L.prongSpanX, L.slewH + 0.08 * S, 0);
        turretYawPivot.add(prong);
        const coil = makeMesh(`emitter_inner_coil_${tag}`, coilGeo, matMetal);
        coil.position.set(sx * (L.prongSpanX - 0.12 * S), L.slewH + 0.52 * S, 0);
        turretYawPivot.add(coil);
        const capGlow = makeMesh(`emitter_prong_beacon_${tag}`, makeRoundedBox(0.10 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.4), matEnergy, false);
        capGlow.position.set(sx * L.prongSpanX, L.slewH + L.prongH + 0.04 * S, 0.04 * S);
        turretYawPivot.add(capGlow);
    }
    prongGeo.dispose();
    coilGeo.dispose();

    const rearCounterweight = makeMesh('crown_rear_stabilizer', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.36 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matArmor);
    rearCounterweight.position.set(0, L.slewH + 0.26 * S, -0.36 * S);
    turretYawPivot.add(rearCounterweight);

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));

    const gyroPts = [];
    for (let gi = 0; gi < 16; gi++) {
        const ga = (gi * Math.PI * 2) / 16;
        gyroPts.push([Math.cos(ga) * L.rRing, Math.sin(ga) * 0.08 * S, Math.sin(ga) * L.rRing]);
    }
    const gyroRing = markNamedPart(makeMesh('monolith_gyro_ring', makeTaperedTube(gyroPts, 0.036 * S, 24, 8, { closed: true }), matMetal));
    gyroRing.userData.allowFloat = true;
    ringOuterPivot.add(gyroRing);

    const nodeGeo = makeRoundedBox(0.09 * S, 0.12 * S, 0.09 * S, 0.02 * S, 1, 2.4);
    for (let ni = 0; ni < 4; ni++) {
        const na = (ni * Math.PI) / 2;
        const gNode = makeMesh(`gyro_node_${ni + 1}`, nodeGeo, matFrame);
        gNode.position.set(Math.cos(na) * L.rRing, Math.sin(na) * 0.08 * S, Math.sin(na) * L.rRing);
        gNode.userData.allowFloat = true;
        ringOuterPivot.add(gNode);
    }
    nodeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.8 }
    }));

    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.prismH * 0.5],
        [L.rPrism * 0.78, -L.prismH * 0.16],
        [L.rPrism, 0],
        [L.rPrism * 0.78, L.prismH * 0.16],
        [0, L.prismH * 0.5]
    ], 6)));
    const prismCore = markNamedPart(makeMesh('monolith_prism_core', prismGeo, matEnergy, false));
    prismCore.userData.allowFloat = true;
    corePivot.add(prismCore);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, 0], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 15] }
    }));

    for (const sx of [-1, 1]) {
        makeStrutBetween(`pitch_trunnion_${sx > 0 ? 'l' : 'r'}`, [sx * (L.prongSpanX - 0.04 * S), 0, 0], [sx * 0.24 * S, 0, 0.26 * S], 0.042 * S, matMetal, { parent: barrelPitchPivot, embed: 0.02 * S, radialSeg: 8 });
    }

    const shroudGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.28 * S, 0.14 * S],
        [0.22 * S, 0.28 * S],
        [0, 0.28 * S]
    ], 14);
    shroudGeo.rotateX(Math.PI * 0.5);
    const emitterShroud = markNamedPart(makeMesh('emitter_focus_shroud', shroudGeo, matFrame));
    emitterShroud.position.set(0, 0, 0.14 * S);
    barrelPitchPivot.add(emitterShroud);

    const lensGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.15 * S, 0.06 * S], [0, 0.09 * S]], 12);
    lensGeo.rotateX(Math.PI * 0.5);
    const focusLens = makeMesh('emitter_focus_lens', lensGeo, matGlass, false);
    focusLens.position.set(0, 0, 0.36 * S);
    barrelPitchPivot.add(focusLens);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        slideAxis: [0, 0, -1],
        limitsMeters: { z: [-0.18 * S, 0] }
    }));

    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.21 * S, 0.14 * S],
        [0.15 * S, 0.32 * S],
        [0, 0.32 * S]
    ], 12);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const focusNozzle = markNamedPart(makeMesh('emitter_focus_nozzle', nozzleGeo, matMetal));
    recoilPivot.add(focusNozzle);

    const muzzleRingGeo = makeLatheProfile([
        [0.11 * S, 0.28 * S],
        [0.155 * S, 0.28 * S],
        [0.145 * S, 0.34 * S],
        [0.11 * S, 0.34 * S],
        [0.11 * S, 0.28 * S]
    ], 12);
    muzzleRingGeo.rotateX(Math.PI * 0.5);
    const muzzleRing = makeMesh('emitter_muzzle_ring', muzzleRingGeo, matEnergy, false);
    recoilPivot.add(muzzleRing);

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.crownTopLocalY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0, hatchBotY + 0.24 * S, -(zWallHatch + 0.16 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthTier], { name: 'col_monolith_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lowerShaft, midCollar, upperShaft], { name: 'col_monolith_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_monolith_crown', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}