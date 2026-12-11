// Asset: space_rocket_tank_farm | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Cryogenic LOX/CH4 Orbital Tank Farm
// Primary: 3 vertical cryo silos + 28m vent/flare truss tower + optional Hortonsphere + control bunker & pipe rack

export const meta = {
    id: 'space_rocket_tank_farm',
    name: 'Rocket Propellant Tank Farm',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'pipe_manifold'],
    sceneTags: ['spaceport', 'rocket', 'tank_farm', 'cryogenic', 'propellant', 'launchpad', 'industrial', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'cryo_steel', 'mars_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasSphereTank: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Cryo Farm', values: { colorway: 'orbital_white', accentColor: '', spireRatio: 1.0, hasSphereTank: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silo Pad', values: { colorway: 'cryo_steel', accentColor: '', spireRatio: 0.92, hasSphereTank: false, hasFloodlights: false, nightMode: false, scale: 0.94 } },
        grand_max: { label: 'Heavy Launch Depot', values: { colorway: 'orbital_white', accentColor: '', spireRatio: 1.12, hasSphereTank: true, hasFloodlights: true, nightMode: false, scale: 1.06 } },
        night_or_state: { label: 'Night Cryo Fueling', values: { colorway: 'cryo_steel', accentColor: '#00E5FF', spireRatio: 1.05, hasSphereTank: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mars Propellant Base', values: { colorway: 'mars_industrial', accentColor: '#FF9E2C', spireRatio: 1.0, hasSphereTank: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['space_orbital_launch_pad', 'space_heavy_lift_rocket', 'space_cryo_tanker_truck', 'space_mission_control_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'cryo_steel', 'mars_industrial'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasSphereTank = options.hasSphereTank !== undefined ? Boolean(options.hasSphereTank) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasSphereTank, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            tank: '#EEF3F8', concrete: '#7D8590', darkConcrete: '#4D545E',
            steel: '#B2BECB', darkSteel: '#3A424D', trim: '#D96B27',
            pipeCryo: '#4A90D9', glow: '#FF9E2C', glass: '#8FD3F4'
        },
        cryo_steel: {
            tank: '#C7D2DE', concrete: '#646C78', darkConcrete: '#3B414B',
            steel: '#8FA0B2', darkSteel: '#2B313B', trim: '#2F6FD6',
            pipeCryo: '#56B8D6', glow: '#00E5FF', glass: '#7BC8EE'
        },
        mars_industrial: {
            tank: '#E8DFD1', concrete: '#8A7362', darkConcrete: '#54443A',
            steel: '#9EA7B0', darkSteel: '#3B3938', trim: '#C94A38',
            pipeCryo: '#D4A24C', glow: '#FF9E2C', glass: '#9AD4E8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padW: 16.8 * S, padD: 14.4 * S, padH: 0.65 * S,
        bundW: 15.0 * S, bundD: 12.6 * S, bundH: 0.72 * S,
        bundTopY: 1.35 * S,
        siloRowZ: -2.45 * S,
        rTank1: 2.05 * S, tank1H: 15.8 * S * spireRatio, tank1X: -1.45 * S,
        rTank2: 1.82 * S, tank2H: 13.8 * S * spireRatio, tank2X: 2.95 * S,
        rTank3: 1.42 * S, tank3H: 11.4 * S * spireRatio, tank3X: -5.25 * S,
        towerX: 5.55 * S, towerZ: -4.15 * S, towerBaseW: 2.35 * S, towerTopW: 0.92 * S,
        towerH: 26.8 * S * spireRatio,
        rSphere: 2.45 * S, sphereX: 3.65 * S, sphereY: 5.65 * S, sphereZ: 2.35 * S,
        bunkerW: 4.5 * S, bunkerH: 2.9 * S, bunkerD: 3.6 * S, bunkerX: -4.35 * S, bunkerZ: 3.15 * S,
        subcoolerX: -0.45 * S, subcoolerZ: 3.25 * S, rSubcooler: 0.68 * S, subcoolerLen: 3.4 * S,
        rackY: 4.45 * S, rackZ: 0.55 * S,
        hasSphereTank: hasSphereTank ? 1 : 0,
        hasFloodlights: hasFloodlights ? 1 : 0
    });

    const matTank = makeMat('mat_tf_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_tf_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDarkConcrete = makeMat('mat_tf_dark_concrete', 'stone_mineral', {
        color: pal.darkConcrete, roughness: 0.90, metalness: 0.03
    });
    const matSteel = makeMat('mat_tf_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_tf_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_tf_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.16
    });
    const matPipeCryo = makeMat('mat_tf_pipe_cryo', 'secondary_trim', {
        color: pal.pipeCryo, roughness: 0.36, metalness: 0.24
    });
    const matGlass = makeMat('mat_tf_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matBeacon = makeMat('mat_tf_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tf_tank) matByName.mat_tf_tank.color.set(p.tank);
        if (matByName.mat_tf_concrete) matByName.mat_tf_concrete.color.set(p.concrete);
        if (matByName.mat_tf_dark_concrete) matByName.mat_tf_dark_concrete.color.set(p.darkConcrete);
        if (matByName.mat_tf_steel) matByName.mat_tf_steel.color.set(p.steel);
        if (matByName.mat_tf_dark_steel) matByName.mat_tf_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_tf_trim) matByName.mat_tf_trim.color.set(p.trim);
        if (matByName.mat_tf_pipe_cryo) matByName.mat_tf_pipe_cryo.color.set(p.pipeCryo);
        if (matByName.mat_tf_glass) matByName.mat_tf_glass.color.set(p.glass);
        if (matByName.mat_tf_beacon) {
            matByName.mat_tf_beacon.color.set(g);
            setDayEmissive(matByName.mat_tf_beacon, g, 0.38);
            setNightEmissive(matByName.mat_tf_beacon, g, 1.75);
        }
    });

    const baseGroup = [];
    const siloGroup = [];
    const towerGroup = [];
    const sphereGroup = [];

    // 1. Stepped Concrete Containment Apron & Equipment Bund (zero Z-fighting >= 0.8m tier step)
    const padBase = markNamedPart(makeMesh(
        'tank_farm_concrete_apron',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.14 * S, 2, 2.45),
        matDarkConcrete
    ));
    padBase.position.set(0, L.padH * 0.5, 0);
    animGroup.add(padBase);
    baseGroup.push(padBase);

    const bundDeck = markNamedPart(makeMesh(
        'tank_farm_containment_bund',
        makeRoundedBox(L.bundW, L.bundH, L.bundD, 0.12 * S, 2, 2.45),
        matConcrete
    ));
    bundDeck.position.set(0, L.padH + L.bundH * 0.5 - 0.02 * S, 0);
    animGroup.add(bundDeck);
    baseGroup.push(bundDeck);

    // Perimeter containment curbs (stepped inward cleanly, open at front entry)
    const curbH = 0.42 * S;
    const curbT = 0.34 * S;
    const curbBack = makeMesh('bund_curb_back', makeRoundedBox(L.bundW - 0.5 * S, curbH, curbT, 0.06 * S, 1, 2.4), matDarkConcrete);
    curbBack.position.set(0, L.bundTopY + curbH * 0.5 - 0.04 * S, -L.bundD * 0.5 + 0.36 * S);
    const curbLeft = makeMesh('bund_curb_left', makeRoundedBox(curbT, curbH, L.bundD - 1.2 * S, 0.06 * S, 1, 2.4), matDarkConcrete);
    curbLeft.position.set(-L.bundW * 0.5 + 0.36 * S, L.bundTopY + curbH * 0.5 - 0.04 * S, 0);
    const curbRight = makeMesh('bund_curb_right', makeRoundedBox(curbT, curbH, L.bundD - 1.2 * S, 0.06 * S, 1, 2.4), matDarkConcrete);
    curbRight.position.set(L.bundW * 0.5 - 0.36 * S, L.bundTopY + curbH * 0.5 - 0.04 * S, 0);
    const curbFrontL = makeMesh('bund_curb_front_l', makeRoundedBox(5.2 * S, curbH, curbT, 0.06 * S, 1, 2.4), matDarkConcrete);
    curbFrontL.position.set(-4.55 * S, L.bundTopY + curbH * 0.5 - 0.04 * S, L.bundD * 0.5 - 0.36 * S);
    const curbFrontR = makeMesh('bund_curb_front_r', makeRoundedBox(5.2 * S, curbH, curbT, 0.06 * S, 1, 2.4), matDarkConcrete);
    curbFrontR.position.set(4.55 * S, L.bundTopY + curbH * 0.5 - 0.04 * S, L.bundD * 0.5 - 0.36 * S);
    animGroup.add(curbBack, curbLeft, curbRight, curbFrontL, curbFrontR);

    // Front entry access ramp & rear concrete buttress ribs
    const entryRamp = makeMesh('tank_farm_entry_ramp', makeRoundedBox(3.4 * S, 0.52 * S, 1.45 * S, 0.08 * S, 1, 2.4), matConcrete);
    entryRamp.position.set(0, L.padH + 0.24 * S, L.bundD * 0.5 + 0.28 * S);
    animGroup.add(entryRamp);

    const buttressGeo = makeRoundedBox(0.48 * S, 0.78 * S, 0.62 * S, 0.07 * S, 1, 2.4);
    for (let bi = -2; bi <= 2; bi++) {
        const bRib = makeMesh(`bund_rear_buttress_${bi + 3}`, buttressGeo, matDarkConcrete);
        bRib.position.set(bi * 2.85 * S, L.padH + 0.36 * S, -L.bundD * 0.5 - 0.14 * S);
        animGroup.add(bRib);
    }
    buttressGeo.dispose();

    // 2. Three Vertical Cryogenic Storage Silos (LOX / CH4 / LN2)
    const segLathe = lodSeg(18, 12);
    const buildCryoSilo = (namePrefix, cx, cz, rTank, totalH, labelText) => {
        const pedH = 1.15 * S;
        const ped = makeMesh(`${namePrefix}_pedestal`, makeRoundedBox(rTank * 2.25, pedH, rTank * 2.25, 0.14 * S, 2, 2.45), matDarkConcrete);
        ped.position.set(cx, L.bundTopY + pedH * 0.5 - 0.04 * S, cz);
        animGroup.add(ped);
        siloGroup.push(ped);

        const skirtBaseY = L.bundTopY + pedH - 0.06 * S;
        const bodyH = totalH - pedH;
        const domeH = rTank * 0.92;
        const cylTopY = bodyH - domeH;

        const profile = [
            [0, 0],
            [rTank * 1.05, 0],
            [rTank * 1.05, 0.35 * S],
            [rTank * 0.98, 0.55 * S],
            [rTank, 0.72 * S],
            [rTank, cylTopY * 0.32],
            [rTank * 1.03, cylTopY * 0.34],
            [rTank * 1.03, cylTopY * 0.36],
            [rTank, cylTopY * 0.38],
            [rTank, cylTopY * 0.68],
            [rTank * 1.03, cylTopY * 0.70],
            [rTank * 1.03, cylTopY * 0.72],
            [rTank, cylTopY * 0.74],
            [rTank, cylTopY],
            [rTank * 0.93, cylTopY + domeH * 0.32],
            [rTank * 0.76, cylTopY + domeH * 0.62],
            [rTank * 0.48, cylTopY + domeH * 0.85],
            [rTank * 0.26, cylTopY + domeH * 0.95],
            [rTank * 0.26, cylTopY + domeH + 0.38 * S],
            [rTank * 0.32, cylTopY + domeH + 0.44 * S],
            [rTank * 0.32, cylTopY + domeH + 0.56 * S],
            [0, cylTopY + domeH + 0.56 * S]
        ];
        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile(profile, segLathe, null, 38));
        const tankMesh = markNamedPart(makeMesh(`${namePrefix}_vessel`, tankGeo, matTank));
        tankMesh.position.set(cx, skirtBaseY, cz);
        animGroup.add(tankMesh);
        siloGroup.push(tankMesh);
        tankGeo.dispose();

        // Structural steel collar bands (stepped proudly outside weld seams)
        const bandProfile = [
            [0, 0], [rTank + 0.11 * S, 0], [rTank + 0.11 * S, 0.24 * S], [0, 0.24 * S]
        ];
        const bandGeo = makeLatheProfile(bandProfile, segLathe, null, 40);
        for (const frac of [0.16, 0.52, 0.84]) {
            const band = makeMesh(`${namePrefix}_band_${Math.round(frac * 100)}`, bandGeo, frac === 0.52 ? matTrim : matSteel);
            band.position.set(cx, skirtBaseY + cylTopY * frac, cz);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Top pressure-relief valve & telemetry cap
        const valveTopY = skirtBaseY + cylTopY + domeH + 0.52 * S;
        const valveCap = makeMesh(`${namePrefix}_relief_valve`, makeRoundedBox(0.54 * S, 0.62 * S, 0.54 * S, 0.08 * S, 1, 2.4), matDarkSteel);
        valveCap.position.set(cx, valveTopY + 0.28 * S, cz);
        animGroup.add(valveCap);

        // Localized vertical level-gauge glow strip on front (+Z)
        const gaugeBar = makeMesh(`${namePrefix}_level_indicator`, makeRoundedBox(0.16 * S, cylTopY * 0.34, 0.14 * S, 0.03 * S, 1, 2.4), matBeacon, false);
        gaugeBar.position.set(cx, skirtBaseY + cylTopY * 0.52, cz + rTank + 0.06 * S);
        animGroup.add(gaugeBar);

        // Stencil label decal on front of silo
        const matLabel = makeCanvasDecal(`mat_${namePrefix}_decal`, (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E242D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.trim;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 58px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(labelText, w * 0.5, h * 0.52, w - 44);
        }, { width: 256, height: 112, roughness: 0.42 });
        mountSurfaceDecal(`${namePrefix}_stencil`, tankMesh, matLabel, [rTank * 1.15, 0.72 * S], {
            face: '+z', offsetUV: [0, cylTopY * 0.22 - bodyH * 0.5], surfaceOffset: 0.018 * S, conformToSurface: 'auto', parent: animGroup
        });

        return { topY: valveTopY, skirtBaseY, cylTopY };
    };

    const silo1 = buildCryoSilo('silo_lox_primary', L.tank1X, L.siloRowZ, L.rTank1, L.tank1H, 'LOX-01');
    const silo2 = buildCryoSilo('silo_ch4_secondary', L.tank2X, L.siloRowZ, L.rTank2, L.tank2H, 'CH4-02');
    const silo3 = buildCryoSilo('silo_ln2_aux', L.tank3X, L.siloRowZ, L.rTank3, L.tank3H, 'LN2-03');

    // Helical insulated cryo-line wrapping primary LOX silo
    const helixGeo = wrapRibbonOnSurface(L.rTank1 + 0.09 * S, silo1.skirtBaseY + 1.4 * S, silo1.skirtBaseY + silo1.cylTopY - 0.9 * S, {
        turns: 1.75, samples: 30, thickness: 0.16 * S, width: 0.26 * S, embed: 0.02 * S, profile: 'round'
    });
    const helixMesh = markNamedPart(makeMesh('silo_lox_helical_cryo_line', helixGeo, matPipeCryo));
    helixMesh.position.set(L.tank1X, 0, L.siloRowZ);
    animGroup.add(helixMesh);
    helixGeo.dispose();

    // Elevated Service Catwalk linking the 3 vertical silos + rear caged ladder
    const catwalkY = silo3.skirtBaseY + silo3.cylTopY * 0.86;
    const catwalkSpanW = (L.tank2X - L.tank3X) + 1.2 * S;
    const catwalkCenterX = (L.tank2X + L.tank3X) * 0.5;
    const catwalkZ = L.siloRowZ - L.rTank1 - 0.72 * S;

    const catwalkDeck = markNamedPart(makeMesh('silo_service_catwalk', makeRoundedBox(catwalkSpanW, 0.24 * S, 1.15 * S, 0.05 * S, 1, 2.4), matDarkSteel));
    catwalkDeck.position.set(catwalkCenterX, catwalkY, catwalkZ);
    animGroup.add(catwalkDeck);

    const railH = 0.98 * S;
    const railBackTop = makeMesh('catwalk_rail_back_top', makeRoundedBox(catwalkSpanW - 0.12 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.4), matTrim);
    railBackTop.position.set(catwalkCenterX, catwalkY + railH, catwalkZ - 0.50 * S);
    const railBackMid = makeMesh('catwalk_rail_back_mid', makeRoundedBox(catwalkSpanW - 0.12 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.4), matSteel);
    railBackMid.position.set(catwalkCenterX, catwalkY + railH * 0.52, catwalkZ - 0.50 * S);
    animGroup.add(railBackTop, railBackMid);

    // Catwalk support columns down to bund + bridge brackets into each silo
    for (const [ci, cx] of [L.tank3X, L.tank1X, L.tank2X].entries()) {
        const col = makeMesh(`catwalk_support_col_${ci + 1}`, makeRoundedBox(0.28 * S, catwalkY - L.bundTopY + 0.12 * S, 0.28 * S, 0.04 * S, 1, 2.4), matDarkSteel);
        col.position.set(cx, L.bundTopY + (catwalkY - L.bundTopY) * 0.5, catwalkZ - 0.28 * S);
        animGroup.add(col);
        makeStrutBetween(`catwalk_silo_bridge_${ci + 1}`, [cx, catwalkY - 0.04 * S, catwalkZ + 0.45 * S], [cx, catwalkY - 0.04 * S, L.siloRowZ], 0.16 * S, matSteel, { embed: 0.18 * S, radialSeg: 8, parent: animGroup });
    }

    // Rear caged vertical ladder on primary LOX silo
    const ladderX = L.tank1X + 0.65 * S;
    const ladderZ = catwalkZ - 0.56 * S;
    makeStrutBetween('rear_ladder_rail_l', [ladderX - 0.26 * S, L.bundTopY, ladderZ], [ladderX - 0.26 * S, catwalkY + 0.85 * S, ladderZ], 0.055 * S, matTrim, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('rear_ladder_rail_r', [ladderX + 0.26 * S, L.bundTopY, ladderZ], [ladderX + 0.26 * S, catwalkY + 0.85 * S, ladderZ], 0.055 * S, matTrim, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    for (let li = 1; li <= 5; li++) {
        const ly = L.bundTopY + ((catwalkY - L.bundTopY) * li) / 6;
        const hoop = makeMesh(`rear_ladder_hoop_${li}`, makeRoundedBox(0.76 * S, 0.08 * S, 0.58 * S, 0.03 * S, 1, 2.4), matSteel);
        hoop.position.set(ladderX, ly, ladderZ - 0.22 * S);
        animGroup.add(hoop);
    }

    // 3. Tall Cryogenic Vent / Flare & Lightning Protection Truss Tower (24-34m Landmark Skyline)
    const towerBaseY = L.bundTopY;
    const towerPedH = 1.05 * S;
    const towerPed = markNamedPart(makeMesh('vent_tower_pedestal', makeRoundedBox(L.towerBaseW + 0.65 * S, towerPedH, L.towerBaseW + 0.65 * S, 0.12 * S, 2, 2.45), matDarkConcrete));
    towerPed.position.set(L.towerX, towerBaseY + towerPedH * 0.5 - 0.04 * S, L.towerZ);
    animGroup.add(towerPed);
    towerGroup.push(towerPed);

    const trussY0 = towerBaseY + towerPedH - 0.06 * S;
    const trussH = L.towerH - 5.2 * S * spireRatio;
    const trussY1 = trussY0 + trussH;
    const halfB0 = L.towerBaseW * 0.46;
    const halfB1 = L.towerTopW * 0.46;

    const evalCorner = (sx, sz, t) => {
        const hw = halfB0 + (halfB1 - halfB0) * t;
        return [L.towerX + sx * hw, trussY0 + trussH * t, L.towerZ + sz * hw];
    };

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const leg = makeStrutBetween(
                `vent_tower_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                evalCorner(sx, sz, 0), evalCorner(sx, sz, 1),
                [0.16 * S, 0.11 * S], matDarkSteel, { embed: 0.14 * S, radialSeg: 8, parent: animGroup }
            );
            towerGroup.push(leg);
        }
    }

    const trussBays = 5;
    for (let bi = 0; bi < trussBays; bi++) {
        const t0 = bi / trussBays;
        const t1 = (bi + 1) / trussBays;
        const tMid = t1;
        const platW = (halfB0 + (halfB1 - halfB0) * tMid) * 2.15;
        if (bi === 1 || bi === 3 || bi === trussBays - 1) {
            const plat = makeMesh(`vent_tower_deck_${bi + 1}`, makeRoundedBox(platW, 0.22 * S, platW, 0.05 * S, 1, 2.4), bi === trussBays - 1 ? matTrim : matSteel);
            plat.position.set(L.towerX, trussY0 + trussH * tMid, L.towerZ);
            animGroup.add(plat);
            towerGroup.push(plat);
        }
        // Alternating X-braces on front (+Z) and side (+X) faces for crisp silhouette
        makeStrutBetween(`vent_brace_f_${bi + 1}`, evalCorner(-1, 1, t0), evalCorner(1, 1, t1), 0.065 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`vent_brace_b_${bi + 1}`, evalCorner(1, -1, t0), evalCorner(-1, -1, t1), 0.065 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`vent_brace_r_${bi + 1}`, evalCorner(1, 1, t0), evalCorner(1, -1, t1), 0.065 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`vent_brace_l_${bi + 1}`, evalCorner(-1, -1, t0), evalCorner(-1, 1, t1), 0.065 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    }

    // Central cryo vent riser & flared exhaust stack + lightning mast
    const stackH = trussH + 2.6 * S * spireRatio;
    const stackProfile = [
        [0, 0], [0.42 * S, 0], [0.42 * S, stackH * 0.86],
        [0.54 * S, stackH * 0.90], [0.54 * S, stackH * 0.94],
        [0.46 * S, stackH * 0.97], [0.64 * S, stackH], [0, stackH]
    ];
    const stackGeo = makeLatheProfile(stackProfile, lodSeg(14, 10), null, 38);
    const ventStack = markNamedPart(makeMesh('vent_tower_cryo_stack', stackGeo, matSteel));
    ventStack.position.set(L.towerX, trussY0 - 0.1 * S, L.towerZ);
    animGroup.add(ventStack);
    towerGroup.push(ventStack);
    stackGeo.dispose();

    const mastBaseY = trussY0 + stackH - 0.15 * S;
    const mastH = 2.6 * S * spireRatio;
    const lightningMast = makeStrutBetween('vent_tower_lightning_mast', [L.towerX, mastBaseY, L.towerZ], [L.towerX, mastBaseY + mastH, L.towerZ], [0.11 * S, 0.035 * S], matSteel, { embed: 0.15 * S, radialSeg: 8, parent: animGroup });
    towerGroup.push(lightningMast);

    const towerTopY = mastBaseY + mastH;
    const aviationBeacon = markNamedPart(makeMesh('vent_tower_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matBeacon, false));
    aviationBeacon.position.set(L.towerX, towerTopY + 0.18 * S, L.towerZ);
    animGroup.add(aviationBeacon);

    // 4. Optional Hero Asymmetric Spherical Hortonsphere Tank (hasSphereTank structure knob)
    if (hasSphereTank) {
        const sphSeg = lodSeg(20, 14);
        const sphProfile = [[0, -L.rSphere]];
        const latSteps = 12;
        for (let si = 1; si < latSteps; si++) {
            const ang = -Math.PI * 0.5 + (Math.PI * si) / latSteps;
            sphProfile.push([Math.cos(ang) * L.rSphere, Math.sin(ang) * L.rSphere]);
        }
        sphProfile.push([0, L.rSphere]);
        const sphereGeo = bakeConvexEdgeHighlight(makeLatheProfile(sphProfile, sphSeg, null, 50));
        const sphereTank = markNamedPart(makeMesh('hortonsphere_lox_vessel', sphereGeo, matTank));
        sphereTank.position.set(L.sphereX, L.sphereY, L.sphereZ);
        animGroup.add(sphereTank);
        sphereGroup.push(sphereTank);
        sphereGeo.dispose();

        // Equatorial structural ring & polar service cap
        const eqGeo = makeLatheProfile([
            [0, -0.18 * S], [L.rSphere + 0.18 * S, -0.18 * S],
            [L.rSphere + 0.24 * S, 0], [L.rSphere + 0.18 * S, 0.18 * S], [0, 0.18 * S]
        ], sphSeg, null, 38);
        const eqRing = makeMesh('hortonsphere_equator_ring', eqGeo, matTrim);
        eqRing.position.set(L.sphereX, L.sphereY, L.sphereZ);
        animGroup.add(eqRing);
        eqGeo.dispose();

        const polarCap = makeMesh('hortonsphere_polar_hatch', makeRoundedBox(0.95 * S, 0.42 * S, 0.95 * S, 0.08 * S, 1, 2.4), matDarkSteel);
        polarCap.position.set(L.sphereX, L.sphereY + L.rSphere + 0.08 * S, L.sphereZ);
        animGroup.add(polarCap);

        // 6 inclined tubular support legs + concrete footings + cross-tie ring
        const footingGeo = makeRoundedBox(0.72 * S, 0.52 * S, 0.72 * S, 0.08 * S, 1, 2.4);
        const legCount = 6;
        const prevFeet = [];
        for (let li = 0; li < legCount; li++) {
            const a = (Math.PI * 2 * li) / legCount + Math.PI / 6;
            const topPt = [L.sphereX + Math.cos(a) * (L.rSphere * 0.96), L.sphereY - 0.18 * S, L.sphereZ + Math.sin(a) * (L.rSphere * 0.96)];
            const botX = L.sphereX + Math.cos(a) * (L.rSphere * 1.16);
            const botZ = L.sphereZ + Math.sin(a) * (L.rSphere * 1.16);
            const botPt = [botX, L.bundTopY + 0.24 * S, botZ];

            const foot = makeMesh(`hortonsphere_footing_${li + 1}`, footingGeo, matDarkConcrete);
            foot.position.set(botX, L.bundTopY + 0.22 * S, botZ);
            animGroup.add(foot);
            sphereGroup.push(foot);

            const leg = makeStrutBetween(`hortonsphere_leg_${li + 1}`, botPt, topPt, [0.20 * S, 0.16 * S], matDarkSteel, { embed: 0.22 * S, radialSeg: 8, parent: animGroup });
            sphereGroup.push(leg);
            prevFeet.push([
                L.sphereX + Math.cos(a) * (L.rSphere * 1.08),
                L.bundTopY + (L.sphereY - L.bundTopY) * 0.44,
                L.sphereZ + Math.sin(a) * (L.rSphere * 1.08)
            ]);
        }
        for (let li = 0; li < legCount; li++) {
            makeStrutBetween(`hortonsphere_tie_${li + 1}`, prevFeet[li], prevFeet[(li + 1) % legCount], 0.075 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
        }
        footingGeo.dispose();

        // Bottom cryogenic feed riser from sphere to manifold
        makeStrutBetween('hortonsphere_feed_riser', [L.sphereX, L.sphereY - L.rSphere + 0.15 * S, L.sphereZ], [L.sphereX, L.bundTopY + 1.05 * S, L.sphereZ], 0.26 * S, matPipeCryo, { embed: 0.15 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween('hortonsphere_rack_link', [L.sphereX, L.bundTopY + 1.15 * S, L.sphereZ], [L.sphereX, L.rackY - 0.1 * S, L.rackZ], 0.22 * S, matPipeCryo, { embed: 0.16 * S, radialSeg: 8, parent: animGroup });
    } else {
        // Compact alternative: twin horizontal auxiliary buffer tanks on the right apron
        const auxGeo = makeLatheProfile([
            [0, -1.9 * S], [0.76 * S, -1.65 * S], [0.85 * S, -1.35 * S],
            [0.85 * S, 1.35 * S], [0.76 * S, 1.65 * S], [0, 1.9 * S]
        ], lodSeg(14, 10), null, 40);
        auxGeo.rotateZ(Math.PI * 0.5);
        for (const [ai, az] of [1.75 * S, 3.85 * S].entries()) {
            const auxTank = makeMesh(`aux_buffer_drum_${ai + 1}`, auxGeo, matTank);
            auxTank.position.set(3.55 * S, L.bundTopY + 1.45 * S, az);
            animGroup.add(auxTank);
            baseGroup.push(auxTank);
            for (const sx of [-1, 1]) {
                const saddle = makeMesh(`aux_drum_saddle_${ai + 1}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.45 * S, 1.05 * S, 1.35 * S, 0.06 * S, 1, 2.4), matDarkConcrete);
                saddle.position.set(3.55 * S + sx * 1.05 * S, L.bundTopY + 0.48 * S, az);
                animGroup.add(saddle);
            }
        }
        auxGeo.dispose();
    }

    // 5. Telemetry Control Bunker (front-left) + Recessed Entry Vestibule + 512px Facility Signage
    const bunker = markNamedPart(makeMesh(
        'control_telemetry_bunker',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.14 * S, 2, 2.45)),
        matConcrete
    ));
    bunker.position.set(L.bunkerX, L.bundTopY + L.bunkerH * 0.5 - 0.04 * S, L.bunkerZ);
    animGroup.add(bunker);
    baseGroup.push(bunker);

    const bunkerRoof = makeMesh('control_bunker_roof_cap', makeRoundedBox(L.bunkerW + 0.34 * S, 0.28 * S, L.bunkerD + 0.34 * S, 0.08 * S, 1, 2.4), matDarkSteel);
    bunkerRoof.position.set(L.bunkerX, L.bundTopY + L.bunkerH + 0.06 * S, L.bunkerZ);
    animGroup.add(bunkerRoof);

    // Recessed blast entry alcove (>= 0.18m recess) facing +Z
    const bunkerDoorAlcove = markNamedPart(makeMesh('bunker_entry_alcove', makeRecessedPanel(1.55 * S, 2.05 * S, 0.56 * S, 0.22 * S, 0.36 * S, 0.05 * S), matDarkSteel));
    bunkerDoorAlcove.position.set(L.bunkerX + 0.95 * S, L.bundTopY + 1.02 * S, L.bunkerZ + L.bunkerD * 0.5 + 0.04 * S);
    animGroup.add(bunkerDoorAlcove);

    // Recessed observation window + side intake louver
    const obsFrame = makeMesh('bunker_obs_frame', makeRecessedPanel(1.75 * S, 0.95 * S, 0.32 * S, 0.16 * S, 0.20 * S, 0.04 * S), matDarkSteel);
    obsFrame.position.set(L.bunkerX - 0.95 * S, L.bundTopY + 1.68 * S, L.bunkerZ + L.bunkerD * 0.5 + 0.03 * S);
    const obsGlass = makeMesh('bunker_obs_glass', makeRoundedBox(1.42 * S, 0.64 * S, 0.08 * S, 0.02 * S, 1, 2.4), matGlass, false);
    obsGlass.position.set(L.bunkerX - 0.95 * S, L.bundTopY + 1.68 * S, L.bunkerZ + L.bunkerD * 0.5 + 0.08 * S);
    const sideLouver = makeMesh('bunker_side_louver', makeRecessedPanel(0.32 * S, 1.15 * S, 1.65 * S, 0.16 * S, 0.18 * S, 0.04 * S, { upAxis: '-x' }), matDarkSteel);
    sideLouver.position.set(L.bunkerX - L.bunkerW * 0.5 - 0.04 * S, L.bundTopY + 1.45 * S, L.bunkerZ);
    animGroup.add(obsFrame, obsGlass, sideLouver);

    // Roof HVAC unit + telemetry dish + glowing status strip
    const roofHvac = makeMesh('bunker_roof_hvac', makeRoundedBox(1.45 * S, 0.68 * S, 1.15 * S, 0.08 * S, 1, 2.4), matSteel);
    roofHvac.position.set(L.bunkerX - 1.05 * S, L.bundTopY + L.bunkerH + 0.52 * S, L.bunkerZ - 0.45 * S);
    const dishMast = makeStrutBetween('bunker_dish_mast', [L.bunkerX + 1.15 * S, L.bundTopY + L.bunkerH + 0.14 * S, L.bunkerZ - 0.55 * S], [L.bunkerX + 1.15 * S, L.bundTopY + L.bunkerH + 1.35 * S, L.bunkerZ - 0.55 * S], 0.09 * S, matDarkSteel, { embed: 0.08 * S, radialSeg: 8, parent: animGroup });
    const dishGeo = makeLatheProfile([[0, 0], [0.22 * S, 0.05 * S], [0.58 * S, 0.22 * S], [0.62 * S, 0.28 * S], [0.54 * S, 0.30 * S], [0, 0.06 * S]], lodSeg(14, 10), null, 40);
    const dishMesh = makeMesh('bunker_telemetry_dish', dishGeo, matTank);
    dishMesh.position.set(L.bunkerX + 1.15 * S, L.bundTopY + L.bunkerH + 1.35 * S, L.bunkerZ - 0.55 * S);
    dishMesh.rotation.set(0.65, 0.35, 0);
    const bunkerStatus = makeMesh('bunker_status_strip', makeRoundedBox(1.55 * S, 0.12 * S, 0.10 * S, 0.02 * S, 1, 2.4), matBeacon, false);
    bunkerStatus.position.set(L.bunkerX - 0.95 * S, L.bundTopY + 2.38 * S, L.bunkerZ + L.bunkerD * 0.5 + 0.06 * S);
    animGroup.add(roofHvac, dishMesh, bunkerStatus);
    dishGeo.dispose();

    // 512px Facility Identification Plaque on Control Bunker (+Z face)
    const matSign = makeCanvasDecal('mat_tf_facility_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, 26);
        ctx2d.fillRect(0, h - 20, w, 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PROPELLANT FARM 04', w * 0.5, h * 0.44, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CRYO LOX / CH4 // HIGH PRESSURE', w * 0.5, h * 0.72, w - 40);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('bunker_facility_plaque', bunker, matSign, [2.85 * S, 0.88 * S], {
        face: '+z', offsetUV: [-0.45 * S, -0.78 * S], surfaceOffset: 0.018 * S, parent: animGroup
    });

    // 6. Cryogenic Subcooler Heat-Exchanger Skid & Circular Pressure Gauge (front-center)
    const skidBase = makeMesh('subcooler_skid_plinth', makeRoundedBox(2.85 * S, 0.34 * S, 4.15 * S, 0.06 * S, 1, 2.4), matDarkSteel);
    skidBase.position.set(L.subcoolerX, L.bundTopY + 0.15 * S, L.subcoolerZ);
    animGroup.add(skidBase);

    const drumGeo = makeLatheProfile([
        [0, -L.subcoolerLen * 0.5],
        [L.rSubcooler * 0.85, -L.subcoolerLen * 0.44],
        [L.rSubcooler, -L.subcoolerLen * 0.38],
        [L.rSubcooler, L.subcoolerLen * 0.38],
        [L.rSubcooler * 0.85, L.subcoolerLen * 0.44],
        [0, L.subcoolerLen * 0.5]
    ], lodSeg(14, 10), null, 40);
    drumGeo.rotateX(Math.PI * 0.5);

    for (const [di, dx] of [-0.74 * S, 0.74 * S].entries()) {
        const drum = markNamedPart(makeMesh(`subcooler_drum_${di + 1}`, drumGeo, matSteel));
        drum.position.set(L.subcoolerX + dx, L.bundTopY + 1.24 * S, L.subcoolerZ);
        animGroup.add(drum);
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`subcooler_pier_${di + 1}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.95 * S, 0.72 * S, 0.36 * S, 0.05 * S, 1, 2.4), matDarkConcrete);
            pier.position.set(L.subcoolerX + dx, L.bundTopY + 0.56 * S, L.subcoolerZ + sz * 1.15 * S);
            animGroup.add(pier);
        }
    }
    drumGeo.dispose();

    // Circular pressure gauge dial mounted on front manifold box
    const gaugeHousing = makeMesh('manifold_gauge_housing', makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.42 * S, 0.24 * S], [0, 0.24 * S]
    ], 14, null, 38), matDarkSteel);
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(L.subcoolerX, L.bundTopY + 1.65 * S, L.subcoolerZ + L.subcoolerLen * 0.5 + 0.12 * S);
    animGroup.add(gaugeHousing);

    const matGaugeDial = makeCanvasDecal('mat_tf_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#20262E';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#20262E';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.22 });
    mountSurfaceDecal('manifold_pressure_dial', gaugeHousing, matGaugeDial, [0.74 * S, 0.74 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 7. Overhead Cryogenic Pipe Rack & Supply Manifold Header
    const rackSpanX0 = -5.45 * S;
    const rackSpanX1 = 5.45 * S;
    const rackFrameX = [-5.2 * S, -1.6 * S, 1.8 * S, 5.2 * S];
    for (const [ri, rx] of rackFrameX.entries()) {
        makeStrutBetween(`pipe_rack_post_f_${ri + 1}`, [rx, L.bundTopY, L.rackZ + 0.58 * S], [rx, L.rackY + 0.28 * S, L.rackZ + 0.58 * S], 0.13 * S, matDarkSteel, { embed: 0.10 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`pipe_rack_post_b_${ri + 1}`, [rx, L.bundTopY, L.rackZ - 0.58 * S], [rx, L.rackY + 0.28 * S, L.rackZ - 0.58 * S], 0.13 * S, matDarkSteel, { embed: 0.10 * S, radialSeg: 8, parent: animGroup });
        const crossBeam = makeMesh(`pipe_rack_beam_${ri + 1}`, makeRoundedBox(0.24 * S, 0.24 * S, 1.48 * S, 0.04 * S, 1, 2.4), matTrim);
        crossBeam.position.set(rx, L.rackY, L.rackZ);
        animGroup.add(crossBeam);
    }

    // 3 parallel overhead cryogenic transfer headers
    const mainPipeLOX = makeTaperedTube([[rackSpanX0, L.rackY + 0.28 * S, L.rackZ - 0.34 * S], [rackSpanX1, L.rackY + 0.28 * S, L.rackZ - 0.34 * S]], 0.22 * S, 10, 10, { capEnds: true });
    const mainPipeCH4 = makeTaperedTube([[rackSpanX0, L.rackY + 0.28 * S, L.rackZ], [rackSpanX1, L.rackY + 0.28 * S, L.rackZ]], 0.20 * S, 10, 10, { capEnds: true });
    const mainPipeLN2 = makeTaperedTube([[rackSpanX0, L.rackY + 0.28 * S, L.rackZ + 0.34 * S], [rackSpanX1, L.rackY + 0.28 * S, L.rackZ + 0.34 * S]], 0.16 * S, 10, 10, { capEnds: true });
    animGroup.add(
        markNamedPart(makeMesh('pipe_header_lox', mainPipeLOX, matPipeCryo)),
        markNamedPart(makeMesh('pipe_header_ch4', mainPipeCH4, matSteel)),
        makeMesh('pipe_header_ln2', mainPipeLN2, matTank)
    );
    mainPipeLOX.dispose(); mainPipeCH4.dispose(); mainPipeLN2.dispose();

    // Silo-to-rack feed pipes + rack-to-vent-tower relief line + rack-to-subcooler drop
    makeStrutBetween('pipe_silo1_drop', [L.tank1X, L.rackY + 0.28 * S, L.siloRowZ + L.rTank1 - 0.2 * S], [L.tank1X, L.rackY + 0.28 * S, L.rackZ - 0.34 * S], 0.20 * S, matPipeCryo, { embed: 0.16 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('pipe_silo2_drop', [L.tank2X, L.rackY + 0.28 * S, L.siloRowZ + L.rTank2 - 0.2 * S], [L.tank2X, L.rackY + 0.28 * S, L.rackZ], 0.18 * S, matSteel, { embed: 0.16 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('pipe_silo3_drop', [L.tank3X, L.rackY + 0.28 * S, L.siloRowZ + L.rTank3 - 0.2 * S], [L.tank3X, L.rackY + 0.28 * S, L.rackZ + 0.34 * S], 0.15 * S, matTank, { embed: 0.16 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('pipe_tower_relief', [L.towerX, L.rackY + 0.28 * S, L.rackZ - 0.34 * S], [L.towerX, L.rackY + 0.28 * S, L.towerZ], 0.20 * S, matSteel, { embed: 0.20 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('pipe_subcooler_feed', [L.subcoolerX, L.rackY + 0.24 * S, L.rackZ + 0.34 * S], [L.subcoolerX, L.bundTopY + 1.55 * S, L.subcoolerZ - 1.15 * S], 0.18 * S, matPipeCryo, { embed: 0.16 * S, radialSeg: 8, parent: animGroup });

    // Front launchpad supply flange nozzle (for pipe_port socket)
    const supplyFlange = markNamedPart(makeMesh('launchpad_supply_flange', makeRoundedBox(1.15 * S, 0.95 * S, 0.72 * S, 0.08 * S, 1, 2.4), matTrim));
    supplyFlange.position.set(L.subcoolerX + 1.45 * S, L.bundTopY + 0.65 * S, L.bundD * 0.5 - 0.12 * S);
    animGroup.add(supplyFlange);
    makeStrutBetween('supply_flange_pipe', [L.subcoolerX + 0.74 * S, L.bundTopY + 1.05 * S, L.subcoolerZ + 1.25 * S], [L.subcoolerX + 1.45 * S, L.bundTopY + 0.72 * S, L.bundD * 0.5 - 0.12 * S], 0.18 * S, matPipeCryo, { embed: 0.14 * S, radialSeg: 8, parent: animGroup });

    // 8. Optional Perimeter Floodlight Masts & Beacons (hasFloodlights structure knob)
    if (hasFloodlights) {
        const mastBaseGeo = makeRoundedBox(0.58 * S, 0.72 * S, 0.58 * S, 0.08 * S, 1, 2.4);
        const headGeo = makeRoundedBox(0.82 * S, 0.36 * S, 0.44 * S, 0.06 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.68 * S, 0.22 * S, 0.12 * S, 0.03 * S, 1, 2.4);
        const mastH = 6.2 * S;
        const corners = [
            [-0.90, 0.88, -0.55],
            [0.90, 0.88, 0.55],
            [-0.90, -0.88, -2.55],
            [0.90, -0.88, 2.55]
        ];
        for (const [fi, [fx, fz, yaw]] of corners.entries()) {
            const base = makeMesh(`floodlight_pedestal_${fi + 1}`, mastBaseGeo, matDarkConcrete);
            placeOnPlinth(base, padBase, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.05 * S });
            animGroup.add(base);
            const bx = base.position.x;
            const by = base.position.y + 0.32 * S;
            const bz = base.position.z;
            makeStrutBetween(`floodlight_pole_${fi + 1}`, [bx, by, bz], [bx, by + mastH, bz], [0.11 * S, 0.075 * S], matDarkSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
            const head = makeMesh(`floodlight_head_${fi + 1}`, headGeo, matDarkSteel);
            head.position.set(bx, by + mastH + 0.12 * S, bz);
            head.rotation.set(0.32, yaw, 0);
            animGroup.add(head);
            const lens = makeMesh(`floodlight_lens_${fi + 1}`, lensGeo, matBeacon, false);
            lens.position.set(bx - Math.sin(yaw) * 0.20 * S, by + mastH + 0.04 * S, bz - Math.cos(yaw) * 0.20 * S);
            lens.rotation.set(0.32, yaw, 0);
            animGroup.add(lens);
        }
        mastBaseGeo.dispose(); headGeo.dispose(); lensGeo.dispose();
    }

    // 9. Hardware Sockets (Bounded Autonomy: 4 semantic sockets) & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.padH, L.padD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });
    addSocket('roof_mount', animGroup, [L.towerX, towerTopY + 0.48 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [L.towerX, mastBaseY + 0.22 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    addSocket('custom_pipe_feed', animGroup, [L.subcoolerX + 1.45 * S, L.bundTopY + 0.65 * S, L.bundD * 0.5 + 0.26 * S], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(baseGroup, { name: 'col_tank_farm_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(siloGroup, { name: 'col_cryo_silos', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_vent_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasSphereTank && sphereGroup.length > 0) {
        addAutoCollider(sphereGroup, { name: 'col_hortonsphere', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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