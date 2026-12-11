// Asset: lane_inhibitor_pedestal | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Role: MOBA / Tower Defense lane inhibitor objective pedestal with rotary containment rings & hovering crystal core.
// Rig: rotary_mechanism (ring_inner_pivot, ring_outer_pivot, core_pivot) | Alignment: bottom-only

export const meta = {
    id: 'lane_inhibitor_pedestal',
    name: 'Lane Inhibitor Pedestal',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_inhibitor', 'energy_core', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower_defense', 'moba', 'inhibitor', 'pedestal', 'crystal', 'structure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_bastion', options: ['azure_bastion', 'crimson_nexus', 'emerald_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.15, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasShieldRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Lane Inhibitor', values: { colorway: 'azure_bastion', accentColor: '', pedestalRadius: 1.85, pylonCount: 4, hasShieldRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tri-Pylon Shrine', values: { colorway: 'azure_bastion', accentColor: '', pedestalRadius: 1.55, pylonCount: 3, hasShieldRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Nexus Bastion', values: { colorway: 'crimson_nexus', accentColor: '', pedestalRadius: 2.15, pylonCount: 6, hasShieldRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Beacon', values: { colorway: 'emerald_sanctum', accentColor: '#00E5FF', pedestalRadius: 2.0, pylonCount: 5, hasShieldRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hex Crown Pedestal', values: { colorway: 'crimson_nexus', accentColor: '#FF9E2C', pedestalRadius: 1.7, pylonCount: 6, hasShieldRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_lane_turret', 'nexus_crystal_monument', 'rune_barrier_gate', 'minion_spawn_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_bastion', 'crimson_nexus', 'emerald_sanctum'], 'azure_bastion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalRadius = clamp(options.pedestalRadius, 1.55, 2.15, 1.85);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasShieldRing = options.hasShieldRing !== undefined ? Boolean(options.hasShieldRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalRadius, pylonCount, hasShieldRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_bastion: { stone: '#6E7785', armor: '#2E5B9A', trim: '#38414E', brass: '#D4A24C', glow: '#00E5FF', glass: '#8FD3F4' },
        crimson_nexus: { stone: '#6D6870', armor: '#9E3240', trim: '#3A353D', brass: '#D8A852', glow: '#FF4B6E', glass: '#FFA0B4' },
        emerald_sanctum: { stone: '#677570', armor: '#2C7A58', trim: '#34423D', brass: '#D4B054', glow: '#38F29A', glass: '#96F0C8' }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_bastion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPlinth = pedestalRadius * S;
    const L = strictLayout({
        S,
        pylonCount,
        rPlinth,
        rStep2: rPlinth * 0.82,
        rCollar: rPlinth * 0.52,
        rWell: rPlinth * 0.34,
        plinthStep1H: 0.28 * S,
        plinthStep2H: 0.28 * S,
        collarH: 0.34 * S,
        wellTopY: 0.86 * S,
        coreCenterY: 2.08 * S,
        coreH: 1.24 * S,
        rCore: 0.34 * S,
        rInnerRing: Math.min(0.60 * S, rPlinth * 0.35),
        rOuterRing: Math.min(0.84 * S, rPlinth * 0.48),
        rPylonOrbit: rPlinth * 0.72,
        pylonH: 1.56 * S,
        pylonW: 0.30 * S,
        pylonD: 0.28 * S
    });

    const matStone = makeMat('mat_inhib_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_inhib_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_inhib_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.78
    });
    const matBrass = makeMat('mat_inhib_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_inhib_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.9, pulseAmpRange: [0.82, 1.18] });

    const matGlass = makeMat('mat_inhib_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_bastion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_inhib_stone) matByName.mat_inhib_stone.color.set(p.stone);
        if (matByName.mat_inhib_armor) matByName.mat_inhib_armor.color.set(p.armor);
        if (matByName.mat_inhib_trim) matByName.mat_inhib_trim.color.set(p.trim);
        if (matByName.mat_inhib_brass) matByName.mat_inhib_brass.color.set(p.brass);
        if (matByName.mat_inhib_glass) matByName.mat_inhib_glass.color.set(p.glass);
        if (matByName.mat_inhib_core) {
            matByName.mat_inhib_core.color.set(g);
            setDayEmissive(matByName.mat_inhib_core, g, 0.55);
            setNightEmissive(matByName.mat_inhib_core, g, 1.55);
        }
    });

    // Helper for beveled octagonal/polygonal ring via makeBeveledExtrude + hole
    const makeRingGeo = (rOut, rIn, depth, sides, bevel) => {
        const outer = [];
        const hole = [];
        for (let i = 0; i < sides; i++) {
            const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
            outer.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let i = sides - 1; i >= 0; i--) {
            const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
            hole.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        return bakeConvexEdgeHighlight(makeBeveledExtrude(outer, depth, bevel, {
            axis: 'y', cornerRadius: bevel * 0.8, holes: [hole]
        }));
    };

    // 1. Stepped Octagonal Stone Plinth & Central Emitter Well
    const step1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthStep1H * 0.72],
        [L.rPlinth * 0.96, L.plinthStep1H],
        [0, L.plinthStep1H]
    ], 8));
    const plinthStep1 = markNamedPart(makeMesh('inhib_plinth_step1', step1Geo, matStone));
    plinthStep1.rotation.y = Math.PI / 8;
    animGroup.add(plinthStep1);

    const step2Y0 = L.plinthStep1H - 0.02 * S;
    const step2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStep2, 0],
        [L.rStep2, L.plinthStep2H * 0.74],
        [L.rStep2 * 0.94, L.plinthStep2H],
        [0, L.plinthStep2H]
    ], 8));
    const plinthStep2 = markNamedPart(makeMesh('inhib_plinth_step2', step2Geo, matArmor));
    plinthStep2.position.set(0, step2Y0, 0);
    plinthStep2.rotation.y = Math.PI / 8;
    animGroup.add(plinthStep2);

    const collarY0 = step2Y0 + L.plinthStep2H - 0.02 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar, 0],
        [L.rCollar * 0.98, L.collarH * 0.55],
        [L.rCollar * 0.88, L.collarH],
        [0, L.collarH]
    ], 8));
    const collarBase = markNamedPart(makeMesh('inhib_collar_base', collarGeo, matTrim));
    collarBase.position.set(0, collarY0, 0);
    collarBase.rotation.y = Math.PI / 8;
    animGroup.add(collarBase);

    const wellRimGeo = makeRingGeo(L.rWell * 1.18, L.rWell * 0.86, 0.10 * S, 8, 0.018 * S);
    const wellRim = markNamedPart(makeMesh('inhib_well_rim', wellRimGeo, matBrass));
    wellRim.position.set(0, L.wellTopY + 0.04 * S, 0);
    animGroup.add(wellRim);

    const wellEmitterGeo = makeLatheProfile([
        [0, 0],
        [L.rWell * 0.88, 0],
        [L.rWell * 0.84, 0.07 * S],
        [0, 0.07 * S]
    ], lodSeg(16, 12));
    const wellEmitter = markNamedPart(makeMesh('inhib_well_emitter', wellEmitterGeo, matCore, false));
    wellEmitter.position.set(0, L.wellTopY - 0.01 * S, 0);
    animGroup.add(wellEmitter);

    // Top-down 512px circular arcane rune medallion mounted on central well emitter
    const wellRuneMat = makeCanvasDecal('mat_inhib_well_rune', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.34, cy + Math.sin(a) * r * 0.34);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.95, cy + Math.sin(a) * r * 0.95);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFE082';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.22, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.1 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });
    const wellDecalD = L.rWell * 1.50;
    mountSurfaceDecal('inhib_well_rune_decal', wellEmitter, wellRuneMat, [wellDecalD, wellDecalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Front (+Z) Lane Command Conduit, Recessed Rune Hatch & 512px Faction Crest
    const frontZ = L.rPlinth * 0.82;
    const frontConduit = markNamedPart(makeMesh('inhib_front_conduit',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.56 * S, 0.44 * S, 0.04 * S, 2, 2.45, 0.92)), matTrim));
    frontConduit.position.set(0, 0.28 * S, frontZ);
    animGroup.add(frontConduit);

    const frontStep = makeMesh('inhib_front_step',
        makeRoundedBox(0.92 * S, 0.14 * S, 0.28 * S, 0.03 * S, 2, 2.5), matStone);
    frontStep.position.set(0, 0.07 * S, frontZ + 0.18 * S);
    animGroup.add(frontStep);

    const frontHatch = markNamedPart(makeMesh('inhib_front_hatch',
        makeRecessedPanel(0.50 * S, 0.38 * S, 0.10 * S, 0.055 * S, 0.055 * S, 0.015 * S), matBrass));
    frontHatch.position.set(0, 0.33 * S, frontZ + 0.21 * S);
    animGroup.add(frontHatch);

    const crestMat = makeCanvasDecal('mat_inhib_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('INH-01', w * 0.5, h * 0.82, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.28 });
    mountSurfaceDecal('inhib_front_crest', frontHatch, crestMat, [0.36 * S, 0.26 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear (-Z) Maintenance Conduit & Riveted Plate (Back-3/4 Polish)
    const rearConduit = markNamedPart(makeMesh('inhib_rear_conduit',
        bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.44 * S, 0.36 * S, 0.035 * S, 2, 2.45, 0.90)), matTrim));
    rearConduit.position.set(0, 0.22 * S, -frontZ * 0.96);
    animGroup.add(rearConduit);

    const rearPlate = makeMesh('inhib_rear_plate',
        makeRoundedBox(0.42 * S, 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBrass);
    rearPlate.position.set(0, 0.26 * S, -frontZ * 0.96 - 0.18 * S);
    animGroup.add(rearPlate);

    // 3. Hero Asymmetric Side Arcane Power Relay (Strictly inside plinth & below rotary sweep)
    const relayAng = (1 / L.pylonCount) * Math.PI * 2;
    const rRelay = L.rPlinth * 0.68;
    const relayX = Math.sin(relayAng) * rRelay;
    const relayZ = Math.cos(relayAng) * rRelay;
    const relayBaseY = step2Y0 + L.plinthStep2H - 0.02 * S;

    const relayBox = markNamedPart(makeMesh('inhib_relay_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.42 * S, 0.32 * S, 0.03 * S, 2, 2.45, 0.92)), matTrim));
    relayBox.position.set(relayX, relayBaseY + 0.21 * S, relayZ);
    relayBox.rotation.y = relayAng;
    animGroup.add(relayBox);

    const relayCap = makeMesh('inhib_relay_cap',
        makeRoundedBox(0.40 * S, 0.08 * S, 0.36 * S, 0.02 * S, 1, 2.5), matArmor);
    relayCap.position.set(relayX, relayBaseY + 0.43 * S, relayZ);
    relayCap.rotation.y = relayAng;
    animGroup.add(relayCap);

    const relayCoilGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.06 * S], [0.06 * S, 0.12 * S],
        [0.09 * S, 0.18 * S], [0.05 * S, 0.24 * S], [0, 0.26 * S]
    ], 10);
    const relayCoil = makeMesh('inhib_relay_coil', relayCoilGeo, matBrass);
    relayCoil.position.set(relayX, relayBaseY + 0.45 * S, relayZ);
    animGroup.add(relayCoil);

    const cablePts = [
        [relayX, relayBaseY + 0.28 * S, relayZ],
        [Math.sin(relayAng) * (rRelay * 0.78), relayBaseY + 0.38 * S, Math.cos(relayAng) * (rRelay * 0.78)],
        [Math.sin(relayAng) * (L.rCollar * 0.88), collarY0 + L.collarH * 0.65, Math.cos(relayAng) * (L.rCollar * 0.88)]
    ];
    const relayCable = makeMesh('inhib_relay_cable', makeTaperedTube(cablePts, 0.038 * S, 10, 8), matBrass);
    animGroup.add(relayCable);

    // 4. Radial Containment Pylons (3-6 Dynamic Structure Knob)
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.24, 0.30 * S, L.pylonD * 1.32, 0.035 * S, 2, 2.45, 0.88));
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.04 * S, 2, 2.45, 0.72));
    const capGeo = makeLatheProfile([
        [0, 0], [L.pylonW * 0.44, 0], [L.pylonW * 0.46, 0.10 * S], [L.pylonW * 0.22, 0.24 * S], [0, 0.28 * S]
    ], 6);
    const runeGeo = makeRoundedBox(0.08 * S, L.pylonH * 0.62, 0.04 * S, 0.012 * S, 1, 2.6);

    const pylonBaseY = step2Y0 + L.plinthStep2H - 0.03 * S;
    for (let i = 0; i < L.pylonCount; i++) {
        const ang = ((i + 0.5) / L.pylonCount) * Math.PI * 2;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const px = sinA * L.rPylonOrbit;
        const pz = cosA * L.rPylonOrbit;

        const foot = makeMesh(`inhib_pylon_foot_${i + 1}`, footGeo, matStone);
        foot.position.set(px, pylonBaseY + 0.14 * S, pz);
        foot.rotation.y = ang;
        animGroup.add(foot);

        const leanRad = 0.11;
        const midR = L.rPylonOrbit - Math.sin(leanRad) * (L.pylonH * 0.5);
        const pillar = markNamedPart(makeMesh(`inhib_pylon_pillar_${i + 1}`, pillarGeo, matArmor));
        pillar.position.set(sinA * midR, pylonBaseY + 0.22 * S + Math.cos(leanRad) * (L.pylonH * 0.5), cosA * midR);
        pillar.rotation.set(0, ang, 0);
        pillar.rotateX(-leanRad);
        animGroup.add(pillar);

        const topR = L.rPylonOrbit - Math.sin(leanRad) * L.pylonH;
        const topY = pylonBaseY + 0.22 * S + Math.cos(leanRad) * L.pylonH;
        const cap = makeMesh(`inhib_pylon_cap_${i + 1}`, capGeo, matBrass);
        cap.position.set(sinA * topR, topY - 0.03 * S, cosA * topR);
        cap.rotation.set(0, ang, 0);
        cap.rotateX(-leanRad);
        animGroup.add(cap);

        const runeR = midR + L.pylonD * 0.44;
        const rune = makeMesh(`inhib_pylon_rune_${i + 1}`, runeGeo, matCore, false);
        rune.position.set(sinA * runeR, pylonBaseY + 0.24 * S + Math.cos(leanRad) * (L.pylonH * 0.52), cosA * runeR);
        rune.rotation.set(0, ang, 0);
        rune.rotateX(-leanRad);
        animGroup.add(rune);

        const strutA = [sinA * (L.rPylonOrbit - 0.08 * S), pylonBaseY + 0.62 * S, cosA * (L.rPylonOrbit - 0.08 * S)];
        const strutB = [sinA * (L.rCollar * 0.88), collarY0 + L.collarH * 0.72, cosA * (L.rCollar * 0.88)];
        makeStrutBetween(`inhib_pylon_strut_${i + 1}`, strutA, strutB, 0.042 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    }
    footGeo.dispose(); pillarGeo.dispose(); capGeo.dispose(); runeGeo.dispose();

    // 5. Rotary Mechanism: Inner Focus Ring (`ring_inner_pivot`)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerRingMesh = makeMesh('inhib_inner_ring', makeRingGeo(L.rInnerRing, L.rInnerRing - 0.075 * S, 0.065 * S, 8, 0.012 * S), matBrass);
    innerRingMesh.userData.allowFloat = true;
    ringInnerPivot.add(innerRingMesh);

    const nodeGeo = makeRoundedBox(0.09 * S, 0.11 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const rn = makeMesh(`inner_ring_node_${k + 1}`, nodeGeo, matTrim);
        rn.position.set(Math.sin(a) * (L.rInnerRing - 0.02 * S), 0, Math.cos(a) * (L.rInnerRing - 0.02 * S));
        rn.rotation.y = a;
        rn.userData.allowFloat = true;
        ringInnerPivot.add(rn);
    }
    nodeGeo.dispose();

    // 6. Optional Counter-Rotating Shield Gimbal Ring (`ring_outer_pivot` -> `ring_outer_offset`)
    if (hasShieldRing) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.22, 0, -0.14] });
        const outerRingMesh = markNamedPart(makeMesh('inhib_outer_ring',
            makeRingGeo(L.rOuterRing, L.rOuterRing - 0.085 * S, 0.075 * S, 12, 0.014 * S), matArmor));
        outerRingMesh.userData.allowFloat = true;
        ringOuterOffset.add(outerRingMesh);

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.07 * S, 0.018 * S, 1, 2.5, 0.8));
        const gemGeo = makeFaceted(makeLatheProfile([[0, -0.06 * S], [0.045 * S, 0], [0, 0.06 * S]], 6));
        for (let k = 0; k < 4; k++) {
            const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
            const fin = makeMesh(`outer_ring_fin_${k + 1}`, finGeo, matBrass);
            fin.position.set(Math.sin(a) * L.rOuterRing, 0, Math.cos(a) * L.rOuterRing);
            fin.rotation.y = a;
            fin.userData.allowFloat = true;
            ringOuterOffset.add(fin);

            const gem = makeMesh(`outer_ring_gem_${k + 1}`, gemGeo, matCore, false);
            gem.position.set(Math.sin(a) * (L.rOuterRing + 0.045 * S), 0, Math.cos(a) * (L.rOuterRing + 0.045 * S));
            gem.userData.allowFloat = true;
            ringOuterOffset.add(gem);
        }
        finGeo.dispose(); gemGeo.dispose();
    }

    // 7. Standard Energy Core Node (`core_pivot`) — Faceted Inhibitor Crystal + Aura + Orbiting Shards
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.8 }
    }));

    const crystalRaw = makeLatheProfile([
        [0, -L.coreH * 0.5],
        [L.rCore * 0.68, -L.coreH * 0.22],
        [L.rCore, 0.04 * S],
        [L.rCore * 0.72, L.coreH * 0.28],
        [0, L.coreH * 0.5]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw));
    const coreCrystal = markNamedPart(makeMesh('inhib_core_crystal', crystalGeo, matCore));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const auraGeo = makeLatheProfile([
        [0, -L.coreH * 0.56],
        [L.rCore * 1.18, 0.03 * S],
        [0, L.coreH * 0.56]
    ], 6);
    const coreAura = makeMesh('inhib_core_aura', auraGeo, matGlass, false);
    coreAura.userData.allowFloat = true;
    corePivot.add(coreAura);

    const crownGeo = makeLatheProfile([
        [0, 0], [L.rCore * 0.42, 0], [L.rCore * 0.52, 0.07 * S], [L.rCore * 0.24, 0.14 * S], [0, 0.14 * S]
    ], 6);
    const crownTop = makeMesh('inhib_core_crown_top', crownGeo, matBrass);
    crownTop.position.set(0, L.coreH * 0.34, 0);
    crownTop.userData.allowFloat = true;
    const crownBot = makeMesh('inhib_core_crown_bot', crownGeo, matBrass);
    crownBot.position.set(0, -L.coreH * 0.34, 0);
    crownBot.rotation.x = Math.PI;
    crownBot.userData.allowFloat = true;
    corePivot.add(crownTop, crownBot);
    crownGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S], [0.06 * S, 0], [0, 0.16 * S]
    ], 5)));
    for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        const sh = makeMesh(`core_shard_${k + 1}`, shardGeo, matCore, false);
        sh.position.set(Math.sin(a) * (L.rCore * 1.48), (k - 1) * 0.16 * S, Math.cos(a) * (L.rCore * 1.48));
        sh.rotation.set(0.18, a, -0.12);
        sh.userData.allowFloat = true;
        corePivot.add(sh);
    }
    shardGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthStep1H, frontZ + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', corePivot, [0, L.coreH * 0.60, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('turret_muzzle', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0, 0.24 * S, frontZ + 0.22 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, 0.22 * S, -frontZ * 0.96 - 0.18 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthStep1, plinthStep2, collarBase], { name: 'col_inhib_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([coreCrystal, ringInnerPivot], { name: 'col_inhib_crown', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}