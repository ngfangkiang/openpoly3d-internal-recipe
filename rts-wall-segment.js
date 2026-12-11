// Asset: rts_wall_segment | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical fortified RTS perimeter wall segment with battered glacis, recessed blast bay, rampart merlons, and asymmetric sensor mast.

export const meta = {
    id: 'rts_wall_segment',
    name: 'RTS Fortified Wall Segment',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fortification_wall', 'modular_snap', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'wall', 'fortification', 'bunker', 'base', 'defense', 'tactical', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_steel', options: ['terran_steel', 'vanguard_cobalt', 'desert_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.2, max: 4.8, step: 0.4 },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.2, step: 0.2 },
        hasGuardPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Bastion Wall', values: { colorway: 'terran_steel', accentColor: '', wallWidth: 4.0, wallHeight: 2.6, hasGuardPost: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Wall', values: { colorway: 'terran_steel', accentColor: '', wallWidth: 3.2, wallHeight: 2.2, hasGuardPost: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Citadel Rampart', values: { colorway: 'vanguard_cobalt', accentColor: '', wallWidth: 4.8, wallHeight: 3.2, hasGuardPost: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Perimeter Alert', values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', wallWidth: 4.0, wallHeight: 2.8, hasGuardPost: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Line Barrier', values: { colorway: 'desert_bastion', accentColor: '#FF9E2C', wallWidth: 4.4, wallHeight: 2.4, hasGuardPost: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_gatehouse_arch', 'rts_watchtower_turret', 'rts_command_bunker', 'rts_corner_bastion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_steel', 'vanguard_cobalt', 'desert_bastion'], 'terran_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallWidth = clamp(options.wallWidth, 3.2, 4.8, 4.0);
    const wallHeight = clamp(options.wallHeight, 2.2, 3.2, 2.6);
    const hasGuardPost = options.hasGuardPost !== undefined ? Boolean(options.hasGuardPost) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wallWidth, wallHeight, hasGuardPost, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_steel: { armor: '#7C8794', concrete: '#5D646E', trim: '#3D444E', brass: '#D4A24C', crate: '#6E5538', glow: '#00E5FF' },
        vanguard_cobalt: { armor: '#3B6396', concrete: '#555E6B', trim: '#2E3642', brass: '#D9A84E', crate: '#5A4834', glow: '#00E5FF' },
        desert_bastion: { armor: '#C4A77D', concrete: '#7D7265', trim: '#4A433B', brass: '#D49B42', crate: '#6B4C2E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wallW: wallWidth * S,
        wallH: wallHeight * S,
        wallD: 1.10 * S,
        plinthW: (wallWidth + 0.36) * S,
        plinthH: 0.24 * S,
        plinthD: 2.10 * S,
        buttressW: 0.72 * S,
        buttressH: (wallHeight + 0.24) * S,
        buttressD: 1.38 * S,
        deckThick: 0.14 * S,
        parapetH: 0.52 * S,
        wallTaper: 0.92,
        rBeacon: 0.085 * S,
        rMast: 0.042 * S,
        rRivet: 0.036 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.6, 2.42);
    const wPreset = roleProfile.weatheringPreset || 'subtle';

    const matArmor = makeMat('mat_rts_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.16,
        microKind: 'panel_lines', weathering: wPreset
    });
    const matConcrete = makeMat('mat_rts_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: wPreset
    });
    const matTrim = makeMat('mat_rts_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rts_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCrate = makeMat('mat_rts_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.74, metalness: 0.04
    });
    const matBeacon = makeMat('mat_rts_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matStrip = makeMat('mat_rts_strip', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rts_armor) matByName.mat_rts_armor.color.set(p.armor);
        if (matByName.mat_rts_concrete) matByName.mat_rts_concrete.color.set(p.concrete);
        if (matByName.mat_rts_trim) matByName.mat_rts_trim.color.set(p.trim);
        if (matByName.mat_rts_brass) matByName.mat_rts_brass.color.set(p.brass);
        if (matByName.mat_rts_crate) matByName.mat_rts_crate.color.set(p.crate);
        if (matByName.mat_rts_beacon) {
            matByName.mat_rts_beacon.color.set(g);
            setDayEmissive(matByName.mat_rts_beacon, g, 0.28);
            setNightEmissive(matByName.mat_rts_beacon, g, 1.50);
        }
        if (matByName.mat_rts_strip) {
            matByName.mat_rts_strip.color.set(g);
            setDayEmissive(matByName.mat_rts_strip, g, 0.24);
            setNightEmissive(matByName.mat_rts_strip, g, 1.35);
        }
    });

    const plinthBase = markNamedPart(makeMesh('wall_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, smooth), matConcrete));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCap = makeMesh('wall_plinth_cap', makeRoundedBox(L.plinthW - 0.14 * S, 0.09 * S, L.plinthD - 0.14 * S, 0.03 * S, 2, smooth), matTrim);
    plinthCap.position.set(0, L.plinthH + 0.035 * S, 0);
    animGroup.add(plinthCap);

    const wallBaseY = L.plinthH + 0.06 * S;
    const curtainW = L.wallW - L.buttressW * 1.32;
    const curtainMesh = markNamedPart(makeMesh('wall_curtain_main', makeRoundedBox(curtainW, L.wallH, L.wallD, 0.05 * S, 2, smooth, L.wallTaper), matArmor));
    curtainMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(curtainMesh);

    const dadoH = 0.44 * S;
    const dadoMesh = makeMesh('wall_dado_trim', makeRoundedBox(curtainW - 0.04 * S, dadoH, L.wallD + 0.12 * S, 0.03 * S, 2, smooth), matConcrete);
    dadoMesh.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const glacisPts = [[0, 0], [0.34 * S, 0], [0.18 * S, 0.40 * S], [0, 0.46 * S]];
    const glacisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(glacisPts, curtainW - 0.10 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const glacisF = markNamedPart(makeMesh('wall_glacis_f', glacisGeo, matTrim));
    glacisF.position.set(0, wallBaseY - 0.02 * S, L.wallD * 0.5 + 0.02 * S);
    const glacisB = makeMesh('wall_glacis_b', glacisGeo, matTrim);
    glacisB.position.set(0, wallBaseY - 0.02 * S, -(L.wallD * 0.5 + 0.02 * S));
    glacisB.rotation.y = Math.PI;
    animGroup.add(glacisF, glacisB);
    glacisGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, L.buttressH, L.buttressD, 0.055 * S, 2, smooth, 0.94));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.09 * S, 0.16 * S, L.buttressD + 0.09 * S, 0.035 * S, 2, smooth));
    const collarGeo = makeRoundedBox(L.buttressW + 0.10 * S, 0.28 * S, L.buttressD + 0.10 * S, 0.03 * S, 2, smooth);
    const stripGeo = makeRoundedBox(0.09 * S, 0.54 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    const beaconHousingGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.45, 0], [L.rBeacon * 1.35, 0.08 * S], [L.rBeacon * 1.05, 0.12 * S], [0, 0.12 * S]], 12);
    const beaconLensGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.09 * S], [L.rBeacon * 0.55, 0.14 * S], [0, 0.15 * S]], 12);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.045 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    const buttressTopY = wallBaseY + L.buttressH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.wallW * 0.5 - L.buttressW * 0.5);
        const buttress = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matArmor));
        buttress.position.set(bx, wallBaseY + L.buttressH * 0.5, 0);
        animGroup.add(buttress);

        const cap = makeMesh(`wall_buttress_cap_${tag}`, capGeo, matTrim);
        cap.position.set(bx, buttressTopY + 0.06 * S, 0);
        animGroup.add(cap);

        const collar = makeMesh(`wall_buttress_collar_${tag}`, collarGeo, matConcrete);
        collar.position.set(bx, wallBaseY + 0.14 * S, 0);
        animGroup.add(collar);

        const stripY = wallBaseY + L.buttressH * 0.62;
        const bTaper = 1 - 0.06 * ((stripY - wallBaseY) / L.buttressH);
        const strip = makeMesh(`wall_status_strip_${tag}`, stripGeo, matStrip, false);
        strip.position.set(bx, stripY, L.buttressD * 0.5 * bTaper + 0.015 * S);
        animGroup.add(strip);

        const housing = markNamedPart(makeMesh(`wall_beacon_housing_${tag}`, beaconHousingGeo, matTrim));
        housing.position.set(bx, buttressTopY + 0.12 * S, L.buttressD * 0.24);
        const lens = makeMesh(`wall_beacon_lens_${tag}`, beaconLensGeo, matBeacon, false);
        lens.position.set(bx, buttressTopY + 0.22 * S, L.buttressD * 0.24);
        animGroup.add(housing, lens);

        for (const [ri, ryFrac] of [[1, 0.34], [2, 0.84]]) {
            const ry = wallBaseY + L.buttressH * ryFrac;
            const rTaper = 1 - 0.06 * ryFrac;
            const rivet = makeMesh(`wall_rivet_${tag}_${ri}`, rivetGeo, matBrass);
            rivet.position.set(bx + sgn * 0.18 * S, ry, L.buttressD * 0.5 * rTaper + 0.01 * S);
            animGroup.add(rivet);
        }
    }
    buttressGeo.dispose(); capGeo.dispose(); collarGeo.dispose(); stripGeo.dispose();
    beaconHousingGeo.dispose(); beaconLensGeo.dispose(); rivetGeo.dispose();

    const bayW = Math.max(1.25 * S, curtainW * 0.68);
    const bayH = L.wallH * 0.56;
    const bayD = 0.20 * S;
    const bayY = wallBaseY + dadoH + bayH * 0.5 + 0.16 * S;
    const bayBotY = bayY - bayH * 0.5;
    const zCurtainAtBayBot = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((bayBotY - wallBaseY) / L.wallH));

    const frontBay = markNamedPart(makeMesh('wall_front_bay', makeRecessedPanel(bayW, bayH, bayD, 0.11 * S, 0.10 * S, 0.018 * S), matTrim));
    frontBay.position.set(0, bayY, zCurtainAtBayBot + 0.02 * S);
    animGroup.add(frontBay);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, bayH + 0.14 * S, 0.13 * S, 0.02 * S, 1, 2.5));
    for (const [ri, rx] of [[1, -bayW * 0.44], [2, 0], [3, bayW * 0.44]]) {
        const rib = makeMesh(`wall_bay_rib_${ri}`, ribGeo, matBrass);
        rib.position.set(rx, bayY, zCurtainAtBayBot + (ri === 2 ? 0.03 * S : 0.09 * S));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_rts_wall_stencil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#2B323C', primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-04', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('wall_tactical_decal', frontBay, stencilMat, [bayW * 0.58, bayH * 0.48], {
        face: '+z', insideRecess: true, recessDepth: 0.10 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const hatchW = 0.88 * S, hatchH = 1.08 * S, hatchD = 0.18 * S;
    const hatchY = wallBaseY + dadoH + hatchH * 0.5 + 0.08 * S;
    const zCurtainAtHatchBot = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((hatchY - hatchH * 0.5 - wallBaseY) / L.wallH));
    const rearHatch = markNamedPart(makeMesh('wall_rear_hatch', makeRecessedPanel(hatchW, hatchH, hatchD, 0.09 * S, 0.09 * S, 0.016 * S), matTrim));
    rearHatch.position.set(0.26 * S, hatchY, -(zCurtainAtHatchBot + 0.02 * S));
    rearHatch.rotation.y = Math.PI;
    animGroup.add(rearHatch);

    const deckY = wallBaseY + L.wallH - 0.02 * S;
    const deckW = L.wallW - L.buttressW * 1.12;
    const deckD = L.wallD + 0.20 * S;
    const deckMesh = markNamedPart(makeMesh('wall_deck_walkway', makeRoundedBox(deckW, L.deckThick, deckD, 0.03 * S, 2, smooth), matTrim));
    deckMesh.position.set(0, deckY + L.deckThick * 0.5, 0);
    animGroup.add(deckMesh);

    const deckTopY = deckY + L.deckThick;
    const parapetBase = makeMesh('wall_parapet_base', makeRoundedBox(deckW - 0.06 * S, 0.16 * S, 0.24 * S, 0.025 * S, 2, smooth), matConcrete);
    parapetBase.position.set(0, deckTopY + 0.06 * S, deckD * 0.5 - 0.14 * S);
    animGroup.add(parapetBase);

    const merlonCount = wallWidth >= 4.4 ? 4 : 3;
    const merlonSpan = deckW - 0.42 * S;
    const merlonW = Math.min(0.62 * S, (merlonSpan / merlonCount) * 0.66);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.parapetH, 0.22 * S, 0.032 * S, 2, smooth, 0.86));
    for (let i = 0; i < merlonCount; i++) {
        const u = merlonCount > 1 ? i / (merlonCount - 1) - 0.5 : 0;
        const merlon = markNamedPart(makeMesh(`wall_merlon_${i + 1}`, merlonGeo, matArmor));
        merlon.position.set(u * (merlonSpan - merlonW), deckTopY + L.parapetH * 0.5 + 0.10 * S, deckD * 0.5 - 0.14 * S);
        animGroup.add(merlon);
    }
    merlonGeo.dispose();

    const railZ = -(deckD * 0.5 - 0.10 * S);
    const railH = 0.54 * S;
    const railPostGeo = makeRoundedBox(0.07 * S, railH, 0.07 * S, 0.015 * S, 1, 2.5);
    for (const [pi, px] of [[1, -deckW * 0.42], [2, 0], [3, deckW * 0.42]]) {
        const rp = makeMesh(`wall_rear_rail_post_${pi}`, railPostGeo, matTrim);
        rp.position.set(px, deckTopY + railH * 0.5 - 0.02 * S, railZ);
        animGroup.add(rp);
    }
    railPostGeo.dispose();

    const railBar = makeMesh('wall_rear_rail_bar', makeRoundedBox(deckW * 0.88, 0.06 * S, 0.07 * S, 0.015 * S, 1, 2.5), matBrass);
    railBar.position.set(0, deckTopY + railH - 0.05 * S, railZ);
    animGroup.add(railBar);

    if (hasGuardPost) {
        const mastX = L.wallW * 0.5 - L.buttressW * 0.5;
        const mastZ = -L.buttressD * 0.18;
        const mastBaseY = buttressTopY + 0.12 * S;
        const mastH = 1.05 * S;

        const sensorPedestal = markNamedPart(makeMesh('sensor_pedestal', makeRoundedBox(0.28 * S, 0.22 * S, 0.28 * S, 0.03 * S, 2, smooth), matArmor));
        sensorPedestal.position.set(mastX, mastBaseY + 0.09 * S, mastZ);
        animGroup.add(sensorPedestal);

        makeStrutBetween('sensor_mast', [mastX, mastBaseY + 0.18 * S, mastZ], [mastX, mastBaseY + mastH, mastZ], [L.rMast * 1.15, L.rMast * 0.75], matTrim, { parent: animGroup, embed: 0.03 * S });

        const dishGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.22 * S, 0.08 * S], [0.24 * S, 0.11 * S], [0.18 * S, 0.11 * S], [0.04 * S, 0.04 * S], [0, 0.04 * S]], 14);
        const sensorDish = markNamedPart(makeMesh('sensor_dish', dishGeo, matArmor));
        sensorDish.position.set(mastX, mastBaseY + mastH * 0.78, mastZ + 0.06 * S);
        sensorDish.rotation.x = Math.PI * 0.42;
        animGroup.add(sensorDish);
        dishGeo.dispose();

        const tipBeacon = makeMesh('sensor_beacon', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.025 * S, 1, 2.4), matBeacon, false);
        tipBeacon.position.set(mastX, mastBaseY + mastH + 0.03 * S, mastZ);
        animGroup.add(tipBeacon);

        const spurZ = L.wallD * 0.5 + 0.30 * S;
        const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.08 * S, 0], [0.08 * S, 0], [0.05 * S, 0.58 * S], [-0.05 * S, 0.58 * S]], 0.10 * S, 0.015 * S, { axis: 'z', cornerRadius: 0.012 * S }));
        const spurX1 = -curtainW * 0.32;
        const spurX2 = -curtainW * 0.12;
        for (const [si, sx] of [[1, spurX1], [2, spurX2]]) {
            const spur = markNamedPart(makeMesh(`barricade_spur_${si}`, spurGeo, matTrim));
            spur.position.set(sx, L.plinthH + 0.04 * S, spurZ);
            spur.rotation.x = 0.42;
            animGroup.add(spur);
        }
        spurGeo.dispose();
        makeStrutBetween('barricade_crossbar', [spurX1 - 0.08 * S, L.plinthH + 0.34 * S, spurZ + 0.12 * S], [spurX2 + 0.08 * S, L.plinthH + 0.34 * S, spurZ + 0.12 * S], 0.034 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const ladX = -curtainW * 0.28;
        const ladBotZ = -(L.wallD * 0.5 + 0.28 * S);
        const ladTopZ = -(deckD * 0.5 - 0.02 * S);
        const ladBotY = L.plinthH + 0.04 * S;
        const ladTopY = deckTopY - 0.02 * S;
        for (const [si, dx] of [['l', 0.18 * S], ['r', -0.18 * S]]) {
            makeStrutBetween(`ladder_stile_${si}`, [ladX + dx, ladBotY, ladBotZ], [ladX + dx, ladTopY, ladTopZ], 0.024 * S, matTrim, { parent: animGroup, embed: 0.025 * S });
        }
        for (let r = 1; r <= 5; r++) {
            const t = r / 6;
            const ry = ladBotY + (ladTopY - ladBotY) * t;
            const rz = ladBotZ + (ladTopZ - ladBotZ) * t;
            makeStrutBetween(`ladder_rung_${r}`, [ladX - 0.18 * S, ry, rz], [ladX + 0.18 * S, ry, rz], 0.018 * S, matBrass, { parent: animGroup, embed: 0.018 * S });
        }

        const crateX = curtainW * 0.28;
        const crateZ = -(L.wallD * 0.5 + 0.26 * S);
        const crateBody = markNamedPart(makeMesh('supply_crate_body', makeRoundedBox(0.50 * S, 0.36 * S, 0.34 * S, 0.025 * S, 2, smooth), matCrate));
        crateBody.position.set(crateX, L.plinthH + 0.24 * S, crateZ);
        const crateLid = makeMesh('supply_crate_lid', makeRoundedBox(0.54 * S, 0.08 * S, 0.38 * S, 0.02 * S, 2, smooth), matTrim);
        crateLid.position.set(crateX, L.plinthH + 0.44 * S, crateZ);
        animGroup.add(crateBody, crateLid);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-L.wallW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [L.wallW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_rts_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}