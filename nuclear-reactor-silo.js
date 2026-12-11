// Asset: nuclear_reactor_silo | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Monumental pressurized nuclear reactor containment silo with auxiliary turbine annex, exhaust stack, and coolant manifold.
export const meta = {
    id: 'nuclear_reactor_silo',
    name: 'Nuclear Reactor Silo',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'industrial_facility'],
    sceneTags: ['nuclear', 'reactor', 'silo', 'industrial', 'factory', 'energy', 'landmark', 'containment'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_concrete', options: ['industrial_concrete', 'hazard_graphite', 'clean_isotope'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        siloHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        coolingPipes: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Standard Reactor Silo',
            values: { colorway: 'industrial_concrete', accentColor: '', siloHeightRatio: 1.0, coolingPipes: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Containment Unit',
            values: { colorway: 'clean_isotope', accentColor: '', siloHeightRatio: 0.9, coolingPipes: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy Megawatt Complex',
            values: { colorway: 'industrial_concrete', accentColor: '', siloHeightRatio: 1.12, coolingPipes: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Operations Core',
            values: { colorway: 'hazard_graphite', accentColor: '#00E5FF', siloHeightRatio: 1.04, coolingPipes: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Graphite Fast-Breeder',
            values: { colorway: 'hazard_graphite', accentColor: '#FF9E2C', siloHeightRatio: 0.96, coolingPipes: true, hasFloodlights: false, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['cooling_tower_twin', 'high_voltage_substation', 'heavy_fuel_storage_tank', 'industrial_control_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_concrete', 'hazard_graphite', 'clean_isotope'], 'industrial_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const siloHeightRatio = clamp(options.siloHeightRatio, 0.9, 1.12, 1.0);
    const coolingPipes = options.coolingPipes !== undefined ? Boolean(options.coolingPipes) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, siloHeightRatio, coolingPipes, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_concrete: { concrete: '#9DA3AB', dark: '#424852', steel: '#B2BEC9', hazard: '#E0A12E', glow: '#00E5FF', beacon: '#FF4B3A' },
        hazard_graphite: { concrete: '#545B66', dark: '#292E36', steel: '#8B96A4', hazard: '#F09D26', glow: '#00E5FF', beacon: '#FF5A36' },
        clean_isotope: { concrete: '#D8DEE6', dark: '#4A5461', steel: '#C2CDD8', hazard: '#2F6FD6', glow: '#2EE6A6', beacon: '#FF8A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 16.4 * S,
        plinthD: 16.8 * S,
        plinthH: 1.6 * S,
        apronH: 0.48 * S,
        rSiloBase: 5.2 * S,
        rSiloTop: 4.65 * S,
        siloH: 18.2 * S * siloHeightRatio,
        domeH: 4.8 * S * siloHeightRatio,
        mastH: 3.8 * S * siloHeightRatio,
        rCupola: 1.65 * S,
        annexW: 4.4 * S,
        annexH: 7.4 * S,
        annexD: 6.4 * S,
        rChimneyBase: 1.18 * S,
        rChimneyTop: 0.78 * S,
        chimneyH: 14.5 * S * siloHeightRatio,
        rTank: 1.12 * S,
        tankLen: 4.8 * S,
        vestibuleW: 4.4 * S,
        vestibuleH: 3.6 * S,
        vestibuleD: 2.8 * S
    });

    const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45, weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_silo_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.86, metalness: 0.05,
        microTexture: true, microKind: 'stone', normalScale: 0.35
    });
    const matSteel = makeMat('mat_silo_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35
    });
    const matHazard = makeMat('mat_silo_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.08
    });
    const matGlass = makeMat('mat_silo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_silo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_silo_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.40,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.75
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.concrete);
        if (matByName.mat_silo_dark) matByName.mat_silo_dark.color.set(p.dark);
        if (matByName.mat_silo_steel) matByName.mat_silo_steel.color.set(p.steel);
        if (matByName.mat_silo_hazard) matByName.mat_silo_hazard.color.set(p.hazard);
        if (matByName.mat_silo_glow) {
            matByName.mat_silo_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_glow, g, 0.32);
            setNightEmissive(matByName.mat_silo_glow, g, 1.55);
        }
        if (matByName.mat_silo_beacon) {
            matByName.mat_silo_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_silo_beacon, p.beacon, 0.40);
            setNightEmissive(matByName.mat_silo_beacon, p.beacon, 1.75);
        }
    });

    const apron = makeMesh('silo_base_apron', makeRoundedBox(L.plinthW + 1.0 * S, L.apronH, L.plinthD + 1.0 * S, 0.12 * S, 1, 2.5), matConcrete);
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('silo_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.5), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const siloBaseY = L.plinthH - 0.12 * S;
    const siloProfile = [
        [0, 0],
        [L.rSiloBase + 0.36 * S, 0],
        [L.rSiloBase + 0.36 * S, 0.92 * S],
        [L.rSiloBase, 1.48 * S],
        [L.rSiloBase * 0.96, L.siloH * 0.48],
        [L.rSiloTop, L.siloH],
        [L.rSiloTop + 0.34 * S, L.siloH],
        [L.rSiloTop + 0.34 * S, L.siloH + 0.68 * S],
        [L.rSiloTop * 0.95, L.siloH + 0.96 * S]
    ];
    for (let k = 1; k <= 6; k++) {
        const ang = (k / 6) * (Math.PI * 0.5);
        const rPt = k === 6 ? 0 : L.rSiloTop * 0.95 * Math.cos(ang);
        const yPt = L.siloH + 0.96 * S + L.domeH * Math.sin(ang);
        siloProfile.push([rPt, yPt]);
    }
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(siloProfile, lodSeg(28, 16), null, 38));
    const siloDrum = markNamedPart(makeMesh('silo_containment_drum', drumGeo, matConcrete));
    siloDrum.position.set(0, siloBaseY, 0);
    animGroup.add(siloDrum);
    drumGeo.dispose();

    const domeCollarGeo = new THREE.TorusGeometry(L.rSiloTop + 0.36 * S, 0.22 * S, 8, lodSeg(28, 16));
    domeCollarGeo.rotateX(Math.PI * 0.5);
    const domeCollar = markNamedPart(makeMesh('silo_dome_ring_collar', domeCollarGeo, matSteel));
    domeCollar.position.set(0, siloBaseY + L.siloH + 0.34 * S, 0);
    animGroup.add(domeCollar);
    domeCollarGeo.dispose();

    const domeTopY = siloBaseY + L.siloH + 0.96 * S + L.domeH;
    const cupolaBaseGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 1.12, 0], [L.rCupola, 0.35 * S], [L.rCupola * 0.96, 1.45 * S], [0, 1.45 * S]
    ], lodSeg(20, 12), null, 35);
    const cupolaBase = markNamedPart(makeMesh('silo_cupola_base', cupolaBaseGeo, matDark));
    cupolaBase.position.set(0, domeTopY - 0.45 * S, 0);
    animGroup.add(cupolaBase);
    cupolaBaseGeo.dispose();

    const cupolaCapGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 1.18, 0], [L.rCupola * 1.18, 0.24 * S], [L.rCupola * 0.46, 0.85 * S], [0, 0.85 * S]
    ], lodSeg(20, 12), null, 35);
    const cupolaCap = markNamedPart(makeMesh('silo_cupola_cap', cupolaCapGeo, matSteel));
    cupolaCap.position.set(0, domeTopY + 0.95 * S, 0);
    animGroup.add(cupolaCap);
    cupolaCapGeo.dispose();

    const mastGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.22 * S, L.mastH * 0.45], [0.08 * S, L.mastH], [0, L.mastH]
    ], 10, null, 35);
    const mast = markNamedPart(makeMesh('silo_lightning_mast', mastGeo, matSteel));
    mast.position.set(0, domeTopY + 1.65 * S, 0);
    animGroup.add(mast);
    mastGeo.dispose();

    const beaconTopY = domeTopY + 1.65 * S + L.mastH;
    const topBeaconGeo = new THREE.SphereGeometry(0.28 * S, 10, 8);
    const topBeacon = markNamedPart(makeMesh('silo_aviation_beacon_top', topBeaconGeo, matBeacon, false));
    topBeacon.position.set(0, beaconTopY + 0.14 * S, 0);
    animGroup.add(topBeacon);
    topBeaconGeo.dispose();

    const midBeaconGeo = new THREE.TorusGeometry(0.26 * S, 0.08 * S, 6, 14);
    midBeaconGeo.rotateX(Math.PI * 0.5);
    const midBeacon = makeMesh('silo_aviation_beacon_mid', midBeaconGeo, matBeacon, false);
    midBeacon.position.set(0, domeTopY + 1.65 * S + L.mastH * 0.52, 0);
    animGroup.add(midBeacon);
    midBeaconGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.siloH * 0.88, 0.96 * S, 0.08 * S, 1, 2.5, 0.76));
    for (let i = 0; i < 8; i++) {
        const ang = i * (Math.PI * 0.25) + Math.PI * 0.125;
        const rib = makeMesh(`silo_buttress_rib_${i + 1}`, ribGeo, matDark);
        rib.position.set(Math.sin(ang) * (L.rSiloBase * 0.93), siloBaseY + L.siloH * 0.45, Math.cos(ang) * (L.rSiloBase * 0.93));
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    for (let bi = 1; bi <= 3; bi++) {
        const t = bi * 0.27;
        const rBand = L.rSiloBase * (1 - 0.105 * t) + 0.10 * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.15 * S, 8, lodSeg(28, 16));
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`silo_tension_band_${bi}`, bandGeo, bi === 2 ? matHazard : matSteel);
        band.position.set(0, siloBaseY + L.siloH * t, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    const conduitGeo = wrapRibbonOnSurface(
        (y, t) => L.rSiloBase * (1 - 0.105 * t) + 0.16 * S,
        siloBaseY + 2.4 * S,
        siloBaseY + L.siloH - 1.2 * S,
        { turns: 1.25, samples: 28, thickness: 0.14 * S, width: 0.34 * S, embed: 0.03 * S }
    );
    animGroup.add(markNamedPart(makeMesh('silo_helical_conduit', conduitGeo, matSteel)));
    conduitGeo.dispose();

    const ventGeo = makeRoundedBox(1.05 * S, 0.72 * S, 0.85 * S, 0.08 * S, 1, 2.5);
    const stripGeo = makeRoundedBox(0.32 * S, 1.85 * S, 0.14 * S, 0.04 * S, 1, 2.5);
    for (let vi = 0; vi < 4; vi++) {
        const ang = vi * (Math.PI * 0.5) + Math.PI * 0.25;
        const rVent = L.rSiloTop * 0.74;
        const vent = makeMesh(`silo_dome_vent_louver_${vi + 1}`, ventGeo, matSteel);
        vent.position.set(Math.sin(ang) * rVent, siloBaseY + L.siloH + 0.96 * S + L.domeH * 0.58, Math.cos(ang) * rVent);
        vent.rotation.y = ang;
        animGroup.add(vent);

        const rStrip = L.rSiloTop + 0.08 * S;
        const strip = makeMesh(`silo_core_status_strip_${vi + 1}`, stripGeo, matGlow, false);
        strip.position.set(Math.sin(ang) * rStrip, siloBaseY + L.siloH * 0.86, Math.cos(ang) * rStrip);
        strip.rotation.y = ang;
        animGroup.add(strip);
    }
    ventGeo.dispose();
    stripGeo.dispose();

    const vestibuleZ = L.rSiloBase + 0.65 * S;
    const vestibule = markNamedPart(makeMesh('silo_entry_vestibule', makeRoundedBox(L.vestibuleW, L.vestibuleH, L.vestibuleD, 0.14 * S, 2, 2.5), matConcrete));
    vestibule.position.set(0, L.plinthH + L.vestibuleH * 0.5 - 0.06 * S, vestibuleZ);
    animGroup.add(vestibule);

    const blastDoorFrame = markNamedPart(makeMesh('silo_blast_door_frame', makeRecessedPanel(2.8 * S, 2.5 * S, 0.75 * S, 0.34 * S, 0.48 * S, 0.06 * S), matDark));
    blastDoorFrame.position.set(0, L.plinthH + 1.24 * S, L.rSiloBase + 2.22 * S);
    animGroup.add(blastDoorFrame);

    const headerBeam = markNamedPart(makeMesh('silo_entry_header_beam', makeRoundedBox(L.vestibuleW + 0.48 * S, 0.64 * S, 1.32 * S, 0.08 * S, 1, 2.5), matHazard));
    headerBeam.position.set(0, L.plinthH + L.vestibuleH - 0.12 * S, L.rSiloBase + 2.08 * S);
    animGroup.add(headerBeam);

    for (const sx of [-1, 1]) {
        const strut = makeStrutBetween(
            `silo_entry_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.vestibuleW * 0.44), L.plinthH + 2.15 * S, L.rSiloBase + 1.92 * S],
            [sx * (L.vestibuleW * 0.44), L.plinthH + L.vestibuleH - 0.32 * S, L.rSiloBase + 2.52 * S],
            0.10 * S, matSteel, { embed: 0.06 * S, parent: animGroup }
        );
        strut.castShadow = true;
    }

    const matPlaque = makeCanvasDecal('mat_silo_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('REACTOR SILO 04', w * 0.56, h * 0.52, w * 0.72);
        const cx = 86;
        const cy = h * 0.52;
        ctx2d.fillStyle = pal.hazard;
        for (let a = 0; a < 3; a++) {
            const start = a * ((Math.PI * 2) / 3) - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, 42, start, start + 0.95);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E232B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.hazard;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('silo_entry_plaque_sign', headerBeam, matPlaque, [2.75 * S, 0.54 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.020 * S, parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_silo_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(24, 24, w - 48, 22);
        ctx2d.fillRect(24, h - 46, w - 48, 22);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.font = 'bold 170px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('04', w * 0.5, h * 0.54, w * 0.82);
    }, { width: 512, height: 320, transparent: true, alphaTest: 0.35 });
    mountSurfaceDecal('silo_flank_stencil_sign', siloDrum, matStencil, [3.2 * S, 2.0 * S], {
        face: '+z', offsetUV: [0, 3.2 * S], surfaceOffset: 0.024 * S, conformToSurface: 'auto', parent: animGroup
    });

    const annexX = -L.rSiloBase - 0.65 * S;
    const annexZ = -0.4 * S;
    const annexBody = markNamedPart(makeMesh('silo_annex_body', bakeConvexEdgeHighlight(makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.14 * S, 2, 2.5)), matConcrete));
    annexBody.position.set(annexX, L.plinthH + L.annexH * 0.5 - 0.08 * S, annexZ);
    animGroup.add(annexBody);

    const annexRoof = makeMesh('silo_annex_roof_slab', makeRoundedBox(L.annexW + 0.32 * S, 0.42 * S, L.annexD + 0.32 * S, 0.08 * S, 1, 2.5), matDark);
    annexRoof.position.set(annexX, L.plinthH + L.annexH + 0.10 * S, annexZ);
    animGroup.add(annexRoof);

    const annexWinBay = makeMesh('silo_annex_window_bay', makeRecessedPanel(2.6 * S, 1.45 * S, 0.45 * S, 0.22 * S, 0.28 * S, 0.04 * S), matDark);
    annexWinBay.position.set(annexX - 0.35 * S, L.plinthH + L.annexH * 0.68, annexZ + L.annexD * 0.5 + 0.08 * S);
    animGroup.add(annexWinBay);

    const annexWinGlow = makeMesh('silo_annex_window_glow', makeRoundedBox(2.1 * S, 0.96 * S, 0.10 * S, 0.02 * S, 1, 2.5), matGlow, false);
    annexWinGlow.position.set(annexX - 0.35 * S, L.plinthH + L.annexH * 0.68, annexZ + L.annexD * 0.5 + 0.14 * S);
    animGroup.add(annexWinGlow);

    const fanHouseGeo = makeLatheProfile([
        [0, 0], [0.95 * S, 0], [0.92 * S, 0.85 * S], [0.76 * S, 1.05 * S], [0, 1.05 * S]
    ], 14, null, 35);
    const fanCoreGeo = makeRoundedBox(0.95 * S, 0.18 * S, 0.95 * S, 0.04 * S, 1, 2.5);
    for (const [fi, fz] of [[1, annexZ - 1.55 * S], [2, annexZ + 1.55 * S]]) {
        const fanH = makeMesh(`silo_annex_fan_housing_${fi}`, fanHouseGeo, matSteel);
        fanH.position.set(annexX - 0.35 * S, L.plinthH + L.annexH + 0.24 * S, fz);
        animGroup.add(fanH);
        const fanC = makeMesh(`silo_annex_fan_core_${fi}`, fanCoreGeo, matDark);
        fanC.position.set(annexX - 0.35 * S, L.plinthH + L.annexH + 1.25 * S, fz);
        animGroup.add(fanC);
    }
    fanHouseGeo.dispose();
    fanCoreGeo.dispose();

    const annexButGeo = makeRoundedBox(0.65 * S, L.annexH * 0.88, 0.72 * S, 0.08 * S, 1, 2.5, 0.75);
    for (const [bi, bz] of [[1, annexZ - 2.1 * S], [2, annexZ + 2.1 * S]]) {
        const abut = makeMesh(`silo_annex_buttress_${bi}`, annexButGeo, matDark);
        abut.position.set(annexX - L.annexW * 0.5 - 0.12 * S, L.plinthH + L.annexH * 0.44, bz);
        animGroup.add(abut);
    }
    annexButGeo.dispose();

    const chimX = 5.65 * S;
    const chimZ = -5.25 * S;
    const chimBase = makeMesh('silo_rear_chimney_base', makeRoundedBox(2.9 * S, 2.4 * S, 2.9 * S, 0.12 * S, 1, 2.5), matDark);
    chimBase.position.set(chimX, L.plinthH + 1.15 * S, chimZ);
    animGroup.add(chimBase);

    const chimGeo = makeLatheProfile([
        [0, 0], [L.rChimneyBase, 0], [L.rChimneyBase * 0.92, L.chimneyH * 0.4], [L.rChimneyTop, L.chimneyH], [0, L.chimneyH]
    ], lodSeg(18, 12), null, 35);
    const chimStack = markNamedPart(makeMesh('silo_rear_chimney_stack', chimGeo, matSteel));
    chimStack.position.set(chimX, L.plinthH + 2.2 * S, chimZ);
    animGroup.add(chimStack);
    chimGeo.dispose();

    const chimCapGeo = new THREE.TorusGeometry(L.rChimneyTop + 0.10 * S, 0.14 * S, 8, 18);
    chimCapGeo.rotateX(Math.PI * 0.5);
    const chimCap = makeMesh('silo_rear_chimney_cap', chimCapGeo, matHazard);
    chimCap.position.set(chimX, L.plinthH + 2.2 * S + L.chimneyH - 0.25 * S, chimZ);
    animGroup.add(chimCap);
    chimCapGeo.dispose();

    for (const [si, sy] of [[1, L.plinthH + 6.5 * S], [2, L.plinthH + 11.8 * S]]) {
        makeStrutBetween(
            `silo_rear_chimney_strut_${si}`,
            [chimX - 0.45 * S, sy, chimZ + 0.45 * S],
            [L.rSiloBase * 0.62, sy, -L.rSiloBase * 0.58],
            0.18 * S, matSteel, { embed: 0.14 * S, parent: animGroup }
        );
    }

    const bollardGeo = makeRoundedBox(0.36 * S, 0.95 * S, 0.36 * S, 0.06 * S, 1, 2.5);
    for (const [bi, bx] of [[1, -2.55 * S], [2, -1.65 * S], [3, 1.65 * S], [4, 2.55 * S]]) {
        const bol = makeMesh(`silo_front_bollard_${bi}`, bollardGeo, matHazard);
        bol.position.set(bx, L.plinthH + 0.44 * S, L.plinthD * 0.5 - 0.65 * S);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    if (coolingPipes) {
        const tankX = 6.35 * S;
        const tankZ = 1.2 * S;
        const tankY = L.plinthH + 2.05 * S;
        const tankGeo = makeLatheProfile([
            [0, -L.tankLen * 0.5],
            [L.rTank * 0.72, -L.tankLen * 0.46],
            [L.rTank, -L.tankLen * 0.36],
            [L.rTank, L.tankLen * 0.36],
            [L.rTank * 0.72, L.tankLen * 0.46],
            [0, L.tankLen * 0.5]
        ], lodSeg(20, 12), null, 35);
        tankGeo.rotateX(Math.PI * 0.5);
        const coolantTank = markNamedPart(makeMesh('silo_coolant_expansion_tank', tankGeo, matSteel));
        coolantTank.position.set(tankX, tankY, tankZ);
        animGroup.add(coolantTank);
        tankGeo.dispose();

        const cradleGeo = makeRoundedBox(2.2 * S, 1.35 * S, 0.72 * S, 0.08 * S, 1, 2.5);
        for (const [ci, cz] of [[1, tankZ - 1.35 * S], [2, tankZ + 1.35 * S]]) {
            const cradle = makeMesh(`silo_tank_cradle_${ci}`, cradleGeo, matDark);
            cradle.position.set(tankX, L.plinthH + 0.62 * S, cz);
            animGroup.add(cradle);
        }
        cradleGeo.dispose();

        const pipe1Geo = makeTaperedTube([
            [L.rSiloBase - 0.45 * S, L.plinthH + 6.4 * S, tankZ - 0.9 * S],
            [tankX, L.plinthH + 6.4 * S, tankZ - 0.9 * S],
            [tankX, tankY + L.rTank * 0.65, tankZ - 0.9 * S]
        ], 0.38 * S, 14, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('silo_coolant_pipe_upper', pipe1Geo, matSteel)));
        pipe1Geo.dispose();

        const pipe2Geo = makeTaperedTube([
            [L.rSiloBase - 0.45 * S, L.plinthH + 4.2 * S, tankZ + 0.9 * S],
            [tankX, L.plinthH + 4.2 * S, tankZ + 0.9 * S],
            [tankX, tankY + L.rTank * 0.65, tankZ + 0.9 * S]
        ], 0.34 * S, 14, 10, { capEnds: true });
        animGroup.add(makeMesh('silo_coolant_pipe_lower', pipe2Geo, matSteel));
        pipe2Geo.dispose();

        const flangeGeo = new THREE.TorusGeometry(0.44 * S, 0.09 * S, 6, 14);
        flangeGeo.rotateY(Math.PI * 0.5);
        for (const [fi, fx, fy, fz] of [
            [1, L.rSiloBase + 0.12 * S, L.plinthH + 6.4 * S, tankZ - 0.9 * S],
            [2, L.rSiloBase + 0.12 * S, L.plinthH + 4.2 * S, tankZ + 0.9 * S],
            [3, tankX - 0.55 * S, L.plinthH + 6.4 * S, tankZ - 0.9 * S],
            [4, tankX - 0.55 * S, L.plinthH + 4.2 * S, tankZ + 0.9 * S]
        ]) {
            const flange = makeMesh(`silo_pipe_flange_${fi}`, flangeGeo, matHazard);
            flange.position.set(fx, fy, fz);
            animGroup.add(flange);
        }
        flangeGeo.dispose();

        const valveGeo = new THREE.TorusGeometry(0.36 * S, 0.06 * S, 6, 12);
        for (const [vi, vz] of [[1, tankZ - 0.9 * S], [2, tankZ + 0.9 * S]]) {
            const valve = makeMesh(`silo_coolant_valve_${vi}`, valveGeo, matHazard);
            valve.position.set(tankX + L.rTank + 0.10 * S, tankY + 0.15 * S, vz);
            valve.rotation.y = Math.PI * 0.5;
            animGroup.add(valve);
        }
        valveGeo.dispose();

        const gaugeHost = makeMesh('silo_pressure_gauge_bezel', makeRoundedBox(0.18 * S, 0.78 * S, 0.78 * S, 0.04 * S, 1, 2.5), matDark);
        gaugeHost.position.set(tankX + L.rTank + 0.04 * S, tankY + 0.20 * S, tankZ);
        animGroup.add(gaugeHost);

        const matGauge = makeCanvasDecal('mat_silo_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F4F7FA';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#202630';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#D93B3B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.76, h * 0.30);
            ctx2d.stroke();
        }, { size: 256, clipCircle: true });
        mountSurfaceDecal('silo_pressure_gauge_dial', gaugeHost, matGauge, [0.64 * S, 0.64 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.016 * S, parent: animGroup
        });
    }

    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.38 * S, 3.4 * S, 0.38 * S, 0.06 * S, 1, 2.5, 0.72);
        const headGeo = makeRoundedBox(0.76 * S, 0.44 * S, 0.52 * S, 0.06 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.58 * S, 0.28 * S, 0.10 * S, 0.02 * S, 1, 2.5);
        for (const [idx, fx, fz] of [[1, -0.88, 0.88], [2, 0.88, 0.88], [3, -0.88, -0.88], [4, 0.88, -0.88]]) {
            const post = makeMesh(`silo_floodlight_post_${idx}`, postGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.04 * S });
            animGroup.add(post);

            const head = makeMesh(`silo_floodlight_head_${idx}`, headGeo, matSteel);
            head.position.set(post.position.x, post.position.y + 1.82 * S, post.position.z);
            head.rotation.y = Math.atan2(-post.position.x, -post.position.z);
            animGroup.add(head);

            const lens = makeMesh(`silo_floodlight_lens_${idx}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 1.82 * S, post.position.z);
            lens.rotation.y = head.rotation.y;
            lens.translateZ(0.26 * S);
            animGroup.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();

        const antMast = makeMesh('silo_annex_comm_mast', makeRoundedBox(0.18 * S, 2.6 * S, 0.18 * S, 0.03 * S, 1, 2.5, 0.65), matSteel);
        antMast.position.set(annexX - 1.2 * S, L.plinthH + L.annexH + 1.45 * S, annexZ - 2.2 * S);
        animGroup.add(antMast);

        const antBeacon = makeMesh('silo_annex_comm_beacon', new THREE.SphereGeometry(0.18 * S, 8, 6), matBeacon, false);
        antBeacon.position.set(annexX - 1.2 * S, L.plinthH + L.annexH + 2.82 * S, annexZ - 2.2 * S);
        animGroup.add(antBeacon);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rSiloBase + 2.85 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, beaconTopY + 0.55 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('coolant_intake', animGroup, [L.plinthW * 0.5 + 0.15 * S, L.plinthH + 2.05 * S, 1.2 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_silo_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([siloDrum, cupolaBase, mast], { name: 'col_silo_containment', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(annexBody, { name: 'col_silo_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });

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