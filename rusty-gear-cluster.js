// Asset: rusty_gear_cluster | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Interlocking 3-gear rusted drivetrain with rear flywheel, safety cage, and oiler manifold.

export const meta = {
    id: 'rusty_gear_cluster',
    name: 'Rusty Gear Cluster',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'industrial_drivetrain'],
    sceneTags: ['gear', 'rusty', 'cluster', 'factory', 'machinery', 'industrial', 'steampunk', 'cog'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxidized_iron', options: ['oxidized_iron', 'verdigris_brass', 'soot_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasGuardCage: { type: 'boolean', group: 'structure', default: true },
        hasOilManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oxidized Iron Drivetrain',
            values: { colorway: 'oxidized_iron', accentColor: '', teethCount: 14, hasGuardCage: true, hasOilManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Foundry Cluster',
            values: { colorway: 'soot_foundry', accentColor: '', teethCount: 10, hasGuardCage: false, hasOilManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Verdigris Gearworks',
            values: { colorway: 'verdigris_brass', accentColor: '', teethCount: 18, hasGuardCage: true, hasOilManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Cluster',
            values: { colorway: 'oxidized_iron', accentColor: '#FF9E2C', teethCount: 12, hasGuardCage: true, hasOilManifold: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Cage Oiler Assembly',
            values: { colorway: 'soot_foundry', accentColor: '#00E5FF', teethCount: 16, hasGuardCage: false, hasOilManifold: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['steam_boiler_manifold', 'hydraulic_press_rig', 'flanged_pipe_junction', 'foundry_overhead_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxidized_iron', 'verdigris_brass', 'soot_foundry'], 'oxidized_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
    const hasOilManifold = options.hasOilManifold !== undefined ? Boolean(options.hasOilManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasGuardCage, hasOilManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oxidized_iron: {
            housing: '#43484F',
            rustGear: '#8E4B2E',
            brassGear: '#B5894A',
            steel: '#9BA6B2',
            copper: '#A8623B',
            base: '#34383E',
            oil: '#9E6822',
            glow: '#FF9E2C'
        },
        verdigris_brass: {
            housing: '#3B4C4A',
            rustGear: '#5E8A78',
            brassGear: '#C89B4E',
            steel: '#A8B6BE',
            copper: '#B5714A',
            base: '#2E3436',
            oil: '#A67826',
            glow: '#00E5FF'
        },
        soot_foundry: {
            housing: '#2F333A',
            rustGear: '#73402B',
            brassGear: '#9A8466',
            steel: '#8B95A1',
            copper: '#8F5738',
            base: '#24272D',
            oil: '#8C5B1D',
            glow: '#FF5A36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxidized_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const teethSec = Math.max(8, Math.round(teethCount * 0.64));
    const teethTert = Math.max(7, Math.round(teethCount * 0.50));
    const rMainPitch = 0.37 * S;
    const rSecPitch = rMainPitch * (teethSec / teethCount);
    const rTertPitch = rMainPitch * (teethTert / teethCount);
    const toothAdd = 0.044 * S;
    const toothDed = 0.048 * S;
    const secAngle = 28 * Math.PI / 180;
    const tertAngle = -34 * Math.PI / 180;
    const mainX = -0.15 * S;
    const mainY = 0.74 * S;
    const distSec = rMainPitch + rSecPitch;
    const distTert = rMainPitch + rTertPitch;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        baseW: 1.56 * S,
        baseH: 0.14 * S,
        baseD: 0.94 * S,
        houseW: 1.18 * S,
        houseH: 0.86 * S,
        houseD: 0.42 * S,
        houseZ: -0.11 * S,
        gearZ: 0.22 * S,
        gearThick: 0.11 * S,
        mainX,
        mainY,
        rMainPitch,
        rMainOuter: rMainPitch + toothAdd,
        rMainInner: rMainPitch - toothDed,
        secX: mainX + Math.cos(secAngle) * distSec,
        secY: mainY + Math.sin(secAngle) * distSec,
        rSecPitch,
        rSecOuter: rSecPitch + toothAdd * 0.92,
        rSecInner: rSecPitch - toothDed * 0.92,
        tertX: mainX + Math.cos(tertAngle) * distTert,
        tertY: mainY + Math.sin(tertAngle) * distTert,
        rTertPitch,
        rTertOuter: rTertPitch + toothAdd * 0.88,
        rTertInner: rTertPitch - toothDed * 0.88,
        rFlywheel: 0.30 * S,
        flywheelZ: -0.37 * S,
        teethCount,
        teethSec,
        teethTert,
        hasGuardCage,
        hasOilManifold
    });

    const matBase = makeMat('mat_cluster_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.90,
        metalness: 0.04,
        weathering: 'subtle'
    });
    const matHousing = makeMat('mat_cluster_housing', 'metal_hardware', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matRustGear = makeMat('mat_cluster_rust_gear', 'metal_hardware', {
        color: pal.rustGear,
        roughness: 0.62,
        metalness: 0.36,
        hdrMetalness: 0.58,
        microKind: 'metal',
        aoAxis: 'radial_z',
        weathering: 'subtle'
    });
    const matRustStatic = makeMat('mat_cluster_rust_static', 'metal_hardware', {
        color: pal.rustGear,
        roughness: 0.64,
        metalness: 0.34,
        hdrMetalness: 0.56,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrassGear = makeMat('mat_cluster_brass_gear', 'metal_hardware', {
        color: pal.brassGear,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matBrassStatic = makeMat('mat_cluster_brass_static', 'metal_hardware', {
        color: pal.brassGear,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_cluster_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matSteelSpin = makeMat('mat_cluster_steel_spin', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_cluster_copper', 'secondary_trim', {
        color: pal.copper,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matOil = makeMat('mat_cluster_oil', 'secondary_trim', {
        color: pal.oil,
        roughness: 0.16,
        metalness: 0.08
    });
    const matGlass = makeMat('mat_cluster_glass', 'glass_clear', {
        color: '#CFE8F2',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matGlow = makeMat('mat_cluster_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxidized_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cluster_base) matByName.mat_cluster_base.color.set(p.base);
        if (matByName.mat_cluster_housing) matByName.mat_cluster_housing.color.set(p.housing);
        if (matByName.mat_cluster_rust_gear) matByName.mat_cluster_rust_gear.color.set(p.rustGear);
        if (matByName.mat_cluster_rust_static) matByName.mat_cluster_rust_static.color.set(p.rustGear);
        if (matByName.mat_cluster_brass_gear) matByName.mat_cluster_brass_gear.color.set(p.brassGear);
        if (matByName.mat_cluster_brass_static) matByName.mat_cluster_brass_static.color.set(p.brassGear);
        if (matByName.mat_cluster_steel) matByName.mat_cluster_steel.color.set(p.steel);
        if (matByName.mat_cluster_steel_spin) matByName.mat_cluster_steel_spin.color.set(p.steel);
        if (matByName.mat_cluster_copper) matByName.mat_cluster_copper.color.set(p.copper);
        if (matByName.mat_cluster_oil) matByName.mat_cluster_oil.color.set(p.oil);
        if (matByName.mat_cluster_beacon) {
            matByName.mat_cluster_beacon.color.set(g);
            setDayEmissive(matByName.mat_cluster_beacon, g, 0.26);
            setNightEmissive(matByName.mat_cluster_beacon, g, 1.55);
        }
    });

    const baseGroup = makeGroup('base_housing_group');
    animGroup.add(baseGroup);

    const baseSlab = markNamedPart(makeMesh(
        'cluster_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(baseSlab);

    const bedplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.055 * S, L.baseD - 0.14 * S, 0.014 * S, 2, 2.5));
    const bedplate = markNamedPart(makeMesh('cluster_iron_bedplate', bedplateGeo, matHousing));
    bedplate.position.set(0, L.baseH + 0.022 * S, -0.02 * S);
    baseGroup.add(bedplate);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.016 * S],
        [0.028 * S, 0.016 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`cluster_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.042 * S, sz * (L.baseD * 0.36) - 0.02 * S);
            baseGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const housing = markNamedPart(makeMesh(
        'cluster_gearbox_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.036 * S, 2, L.smooth)),
        matHousing
    ));
    housing.position.set(0.06 * S, L.baseH + 0.04 * S + L.houseH * 0.5, L.houseZ);
    baseGroup.add(housing);

    const topCap = markNamedPart(makeMesh(
        'cluster_housing_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.houseW - 0.08 * S, 0.065 * S, L.houseD - 0.05 * S, 0.018 * S, 2, 2.5)),
        matRustStatic
    ));
    topCap.position.set(0.06 * S, L.baseH + 0.04 * S + L.houseH + 0.022 * S, L.houseZ);
    baseGroup.add(topCap);

    const ribGeo = makeRoundedBox(0.065 * S, L.houseH * 0.72, 0.07 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`cluster_side_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matRustStatic);
        rib.position.set(0.06 * S + sx * (L.houseW * 0.44), L.baseH + 0.38 * S, L.houseZ + L.houseD * 0.5 + 0.018 * S);
        baseGroup.add(rib);
    }
    ribGeo.dispose();

    const rearHatch = markNamedPart(makeMesh(
        'cluster_rear_service_hatch',
        makeRecessedPanel(0.46 * S, 0.46 * S, 0.05 * S, 0.045 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }),
        matRustStatic
    ));
    rearHatch.position.set(0.28 * S, L.baseH + 0.48 * S, L.houseZ - L.houseD * 0.5 - 0.016 * S);
    baseGroup.add(rearHatch);

    const matRearStencil = makeCanvasDecal('mat_cluster_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2F35';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E6CFA8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('UNIT-74B', w * 0.5, h * 0.36, w - 40);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('TORQUE 420NM', w * 0.5, h * 0.62, w - 40);
        ctx2d.fillStyle = '#9BA6B2';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('OIL SAE-90', w * 0.5, h * 0.82, w - 40);
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.12 });
    mountSurfaceDecal('cluster_rear_plate_decal', rearHatch, matRearStencil, [0.32 * S, 0.32 * S], {
        face: '-z',
        insideRecess: true,
        recessDepth: 0.022 * S,
        surfaceOffset: 0.005 * S,
        parent: baseGroup
    });

    const finGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.065 * S, 0.007 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`cluster_rear_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(0.28 * S, L.baseH + 0.16 * S + f * 0.065 * S, L.houseZ - L.houseD * 0.5 - 0.024 * S);
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S],
        [0.118 * S, 0.042 * S], [0.118 * S, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(14, 10));
    const portY = L.baseH + 0.42 * S;
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`cluster_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHousing));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(0.06 * S + sgn * (L.houseW * 0.5 - 0.015 * S), portY, L.houseZ);
        baseGroup.add(flange);
    }
    flangeGeo.dispose();

    const gearTrainGroup = makeGroup('gear_train_group');
    animGroup.add(gearTrainGroup);

    const buildBearingShaft = (tag, x, y, rShaft, rCollar, zFront) => {
        const len = zFront - (L.houseZ - 0.02 * S);
        const shaftGeo = makeLatheProfile([
            [0, 0], [rShaft, 0], [rShaft, len], [0, len]
        ], lodSeg(12, 8));
        shaftGeo.rotateX(Math.PI * 0.5);
        const shaft = makeMesh(`cluster_axle_${tag}`, shaftGeo, matSteel);
        shaft.position.set(x, y, L.houseZ - 0.02 * S);
        baseGroup.add(shaft);
        shaftGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, 0], [rCollar, 0], [rCollar, 0.045 * S],
            [rCollar * 0.78, 0.055 * S], [rCollar * 0.78, 0.085 * S], [0, 0.085 * S]
        ], lodSeg(14, 10));
        collarGeo.rotateX(Math.PI * 0.5);
        const collar = makeMesh(`cluster_bearing_collar_${tag}`, collarGeo, matRustStatic);
        collar.position.set(x, y, L.houseZ + L.houseD * 0.5 - 0.018 * S);
        baseGroup.add(collar);
        collarGeo.dispose();
    };

    const buildSpokedGear = (pivotNode, tag, teeth, rOuter, rInner, thick, spokeCount, matBody, matHub) => {
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(teeth, rOuter, rInner, 0.47),
            thick,
            0.013 * S,
            { axis: 'z', bevelSegments: 1 }
        ));
        pivotNode.add(markNamedPart(makeMesh(`cluster_gear_${tag}_body`, cogGeo, matBody)));
        cogGeo.dispose();

        const rimR = rInner * 0.78;
        const rimGeo = new THREE.TorusGeometry(rimR, 0.022 * S, 8, lodSeg(20, 14));
        const rimFront = makeMesh(`cluster_gear_${tag}_rim_f`, rimGeo, matHub);
        rimFront.position.set(0, 0, thick * 0.48);
        const rimBack = makeMesh(`cluster_gear_${tag}_rim_b`, rimGeo, matHub);
        rimBack.position.set(0, 0, -thick * 0.48);
        pivotNode.add(rimFront, rimBack);
        rimGeo.dispose();

        const hubR = Math.max(0.065 * S, rInner * 0.34);
        const hubGeo = makeLatheProfile([
            [0, -thick * 0.68], [hubR, -thick * 0.68],
            [hubR, thick * 0.68], [hubR * 0.62, thick * 0.88], [0, thick * 0.88]
        ], lodSeg(12, 8));
        hubGeo.rotateX(Math.PI * 0.5);
        pivotNode.add(makeMesh(`cluster_gear_${tag}_hub`, hubGeo, matHub));
        hubGeo.dispose();

        const nutGeo = makeLatheProfile([
            [0, 0], [hubR * 0.48, 0], [hubR * 0.48, 0.036 * S], [0, 0.036 * S]
        ], 6);
        nutGeo.rotateX(Math.PI * 0.5);
        const nut = makeMesh(`cluster_gear_${tag}_nut`, nutGeo, matSteelSpin);
        nut.position.set(0, 0, thick * 0.82);
        pivotNode.add(nut);
        nutGeo.dispose();

        const spokeGeo = makeRoundedBox(rimR * 1.72, 0.036 * S, 0.034 * S, 0.008 * S, 1, 2.5);
        for (let k = 0; k < spokeCount; k++) {
            const sp = makeMesh(`cluster_gear_${tag}_spoke_${k + 1}`, spokeGeo, matHub);
            sp.rotation.z = (k * Math.PI) / spokeCount;
            sp.position.set(0, 0, thick * 0.34);
            pivotNode.add(sp);
        }
        spokeGeo.dispose();
    };

    buildBearingShaft('main', L.mainX, L.mainY, 0.062 * S, 0.125 * S, L.gearZ + 0.02 * S);
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', gearTrainGroup, [L.mainX, L.mainY, L.gearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    buildSpokedGear(gearPivot, 'main', L.teethCount, L.rMainOuter, L.rMainInner, L.gearThick, 3, matRustGear, matSteelSpin);

    buildBearingShaft('sec', L.secX, L.secY, 0.048 * S, 0.095 * S, L.gearZ + 0.02 * S);
    const secRpm = -Math.round((14 * L.teethCount) / L.teethSec);
    const gearSecPivot = markNamedPart(mountPivotAtLocal('gear_secondary_pivot', gearTrainGroup, [L.secX, L.secY, L.gearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: secRpm, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    buildSpokedGear(gearSecPivot, 'sec', L.teethSec, L.rSecOuter, L.rSecInner, L.gearThick * 0.90, 2, matBrassGear, matRustGear);

    buildBearingShaft('tert', L.tertX, L.tertY, 0.042 * S, 0.085 * S, L.gearZ + 0.02 * S);
    const tertRpm = -Math.round((14 * L.teethCount) / L.teethTert);
    const gearTertPivot = markNamedPart(mountPivotAtLocal('gear_tertiary_pivot', gearTrainGroup, [L.tertX, L.tertY, L.gearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: tertRpm, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    buildSpokedGear(gearTertPivot, 'tert', L.teethTert, L.rTertOuter, L.rTertInner, L.gearThick * 0.84, 2, matBrassGear, matSteelSpin);

    const rearShaftGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(12, 8));
    rearShaftGeo.rotateX(Math.PI * 0.5);
    const rearShaft = makeMesh('cluster_rear_drive_shaft', rearShaftGeo, matSteel);
    rearShaft.position.set(L.mainX, L.mainY, L.flywheelZ - 0.02 * S);
    baseGroup.add(rearShaft);
    rearShaftGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', gearTrainGroup, [L.mainX, L.mainY, L.flywheelZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const flyRimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.036 * S, 10, lodSeg(22, 16));
    rotorPivot.add(markNamedPart(makeMesh('cluster_rear_flywheel_rim', flyRimGeo, matRustGear)));
    flyRimGeo.dispose();
    const flyHubGeo = makeLatheProfile([
        [0, -0.05 * S], [0.085 * S, -0.05 * S], [0.085 * S, 0.05 * S], [0, 0.05 * S]
    ], lodSeg(12, 8));
    flyHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('cluster_rear_flywheel_hub', flyHubGeo, matSteelSpin));
    flyHubGeo.dispose();
    const flySpokeGeo = makeRoundedBox(L.rFlywheel * 1.9, 0.036 * S, 0.032 * S, 0.007 * S, 1, 2.6);
    for (let k = 0; k < 2; k++) {
        const fsp = makeMesh(`cluster_rear_flywheel_spoke_${k + 1}`, flySpokeGeo, matBrassGear);
        fsp.rotation.z = k * Math.PI * 0.5;
        rotorPivot.add(fsp);
    }
    flySpokeGeo.dispose();

    const beaconBase = makeMesh(
        'cluster_beacon_pedestal',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.04 * S], [0.052 * S, 0.068 * S], [0, 0.068 * S]], 10),
        matHousing
    );
    beaconBase.position.set(0.46 * S, L.baseH + 0.04 * S + L.houseH + 0.042 * S, L.houseZ);
    const beaconBulb = markNamedPart(makeMesh('cluster_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false));
    beaconBulb.position.set(0.46 * S, L.baseH + 0.04 * S + L.houseH + 0.13 * S, L.houseZ);
    const beaconCageGeo = new THREE.TorusGeometry(0.068 * S, 0.009 * S, 6, 12);
    const beaconCage = makeMesh('cluster_beacon_guard', beaconCageGeo, matSteel);
    beaconCage.position.set(0.46 * S, L.baseH + 0.04 * S + L.houseH + 0.13 * S, L.houseZ);
    baseGroup.add(beaconBase, beaconBulb, beaconCage);
    beaconCageGeo.dispose();

    if (L.hasGuardCage) {
        const rCage = L.rMainOuter + 0.075 * S;
        const cagePts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (88 + i * 16.5) * Math.PI / 180;
            cagePts.push([
                L.mainX + Math.cos(ang) * rCage,
                L.mainY + Math.sin(ang) * rCage,
                L.gearZ + 0.015 * S
            ]);
        }
        const cageBarGeo = makeTaperedTube(cagePts, 0.022 * S, lodSeg(18, 12), 8, { profile: 'round' });
        const cageArch = markNamedPart(makeMesh('cluster_safety_guard_arch', cageBarGeo, matSteel));
        baseGroup.add(cageArch);
        cageBarGeo.dispose();

        const pTop = cagePts[0];
        const pMid = cagePts[5];
        const pBot = cagePts[cagePts.length - 1];
        baseGroup.add(makeStrutBetween('cluster_guard_strut_top', pTop, [pTop[0], pTop[1] - 0.06 * S, L.houseZ + L.houseD * 0.42], 0.016 * S, matRustStatic, { embed: 0.02 * S }));
        baseGroup.add(makeStrutBetween('cluster_guard_strut_mid', pMid, [L.mainX - L.rMainOuter * 0.72, pMid[1], L.houseZ + L.houseD * 0.42], 0.016 * S, matRustStatic, { embed: 0.02 * S }));
        baseGroup.add(makeStrutBetween('cluster_guard_strut_bot', pBot, [pBot[0], L.baseH + 0.02 * S, pBot[2]], 0.018 * S, matRustStatic, { embed: 0.02 * S }));

        const signPlate = markNamedPart(makeMesh(
            'cluster_hazard_placard',
            makeRoundedBox(0.32 * S, 0.12 * S, 0.022 * S, 0.006 * S, 1, 2.6),
            matHousing
        ));
        signPlate.position.set(0.38 * S, L.baseH + 0.14 * S, L.baseD * 0.34);
        baseGroup.add(signPlate);

        const matHazard = makeCanvasDecal('mat_cluster_hazard_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#1E2228';
            for (let x = -h; x < w + h; x += 36) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, 0);
                ctx2d.lineTo(x + 18, 0);
                ctx2d.lineTo(x - 14, h);
                ctx2d.lineTo(x - 32, h);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#1E2228';
            ctx2d.fillRect(28, 22, w - 56, h - 44);
            ctx2d.fillStyle = '#FFD25A';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('CAUTION GEARS', w * 0.5, h * 0.62, w - 72);
        }, { width: 256, height: 128, roughness: 0.55, metalness: 0.08 });
        mountSurfaceDecal('cluster_hazard_label', signPlate, matHazard, [0.29 * S, 0.10 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: baseGroup
        });
    }

    if (L.hasOilManifold) {
        const oilerX = -0.30 * S;
        const oilerBaseY = L.baseH + 0.04 * S + L.houseH + 0.048 * S;
        const oilerCapBot = makeMesh(
            'cluster_oiler_base',
            makeLatheProfile([[0, 0], [0.092 * S, 0], [0.092 * S, 0.038 * S], [0, 0.038 * S]], 12),
            matBrassStatic
        );
        oilerCapBot.position.set(oilerX, oilerBaseY, L.houseZ);
        const oilerOil = makeMesh(
            'cluster_oiler_fluid',
            makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.105 * S], [0, 0.105 * S]], 12),
            matOil
        );
        oilerOil.position.set(oilerX, oilerBaseY + 0.036 * S, L.houseZ);
        const oilerGlass = markNamedPart(makeMesh(
            'cluster_oiler_glass',
            makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.15 * S], [0, 0.15 * S]], 14),
            matGlass,
            false
        ));
        oilerGlass.position.set(oilerX, oilerBaseY + 0.036 * S, L.houseZ);
        const oilerCapTop = makeMesh(
            'cluster_oiler_cap',
            makeLatheProfile([[0, 0], [0.094 * S, 0], [0.094 * S, 0.032 * S], [0.036 * S, 0.056 * S], [0, 0.056 * S]], 12),
            matBrassStatic
        );
        oilerCapTop.position.set(oilerX, oilerBaseY + 0.184 * S, L.houseZ);
        baseGroup.add(oilerCapBot, oilerOil, oilerGlass, oilerCapTop);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', baseGroup, [oilerX, oilerBaseY + 0.275 * S, L.houseZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const vStem = makeMesh('cluster_oiler_valve_stem', makeLatheProfile([[0, -0.045 * S], [0.016 * S, -0.045 * S], [0.016 * S, 0.02 * S], [0, 0.02 * S]], 8), matSteel);
        const vRimGeo = new THREE.TorusGeometry(0.085 * S, 0.014 * S, 8, 14);
        vRimGeo.rotateX(Math.PI * 0.5);
        const vRim = makeMesh('cluster_oiler_valve_rim', vRimGeo, matRustStatic);
        const vSpoke = makeMesh('cluster_oiler_valve_spoke', makeRoundedBox(0.16 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrassStatic);
        valvePivot.add(vStem, vRim, vSpoke);
        vRimGeo.dispose();

        const feedPipeGeo = makeTaperedTube([
            [oilerX + 0.07 * S, oilerBaseY + 0.02 * S, L.houseZ],
            [0.06 * S, oilerBaseY + 0.08 * S, L.houseZ + 0.06 * S],
            [0.24 * S, oilerBaseY + 0.02 * S, L.houseZ + 0.14 * S],
            [L.secX, L.secY + 0.06 * S, L.houseZ + L.houseD * 0.44]
        ], 0.018 * S, lodSeg(16, 10), 8, { profile: 'round' });
        baseGroup.add(markNamedPart(makeMesh('cluster_copper_oil_pipe', feedPipeGeo, matCopper)));
        feedPipeGeo.dispose();

        const dialPos = [0.04 * S, L.baseH + 0.04 * S + L.houseH + 0.13 * S, L.houseZ + 0.12 * S];
        const dialStem = makeMesh('cluster_gauge_stem', makeLatheProfile([[0, -0.095 * S], [0.022 * S, -0.095 * S], [0.022 * S, 0], [0, 0]], 8), matBrassStatic);
        dialStem.position.set(dialPos[0], dialPos[1], dialPos[2]);
        const dialBodyGeo = makeLatheProfile([
            [0, -0.032 * S], [0.095 * S, -0.032 * S], [0.095 * S, 0.032 * S], [0, 0.032 * S]
        ], 16);
        dialBodyGeo.rotateX(Math.PI * 0.5);
        const dialBody = markNamedPart(makeMesh('cluster_pressure_gauge_body', dialBodyGeo, matBrassStatic));
        dialBody.position.set(dialPos[0], dialPos[1], dialPos[2]);
        baseGroup.add(dialStem, dialBody);
        dialBodyGeo.dispose();

        const matGauge = makeCanvasDecal('mat_cluster_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#EFE6D2';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#2B2F35';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.18, Math.PI * 0.25); ctx2d.stroke();
            ctx2d.strokeStyle = '#1E2228';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#2B2F35';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 0.85
        });
        mountSurfaceDecal('cluster_pressure_gauge_face', dialBody, matGauge, [0.165 * S, 0.165 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: baseGroup
        });
    }

    addSocket('port_a', animGroup, [0.06 * S - L.houseW * 0.5 - 0.175 * S, portY, L.houseZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.06 * S + L.houseW * 0.5 + 0.175 * S, portY, L.houseZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_cluster_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearTrainGroup, { name: 'col_cluster_gears', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}