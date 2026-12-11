// Asset: dataviz_globe_network | Pack: dataviz_3d | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Interactive 3D Globe Network
// Features: Stylized relief continents, glowing data-link arcs, meridian gimbal cradle, orbiting relay rings & 512px telemetry plaque

export const meta = {
    id: 'dataviz_globe_network',
    name: '3D Globe Network',
    pack: 'dataviz_3d',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'dataviz_telemetry'],
    sceneTags: ['globe', 'network', 'dataviz', 'telemetry', 'hologram', 'saas', 'orbit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cobalt', options: ['cyber_cobalt', 'emerald_grid', 'amber_exec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        globeRadius: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        orbitCount: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cyber Cobalt Network',
            values: { colorway: 'cyber_cobalt', accentColor: '', globeRadius: 0.34, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desk Node',
            values: { colorway: 'emerald_grid', accentColor: '', globeRadius: 0.28, orbitCount: 1, hasPedestal: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Executive Global Hub',
            values: { colorway: 'amber_exec', accentColor: '', globeRadius: 0.42, orbitCount: 3, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Telemetry Pulse',
            values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', globeRadius: 0.34, orbitCount: 3, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Holo-Globe',
            values: { colorway: 'emerald_grid', accentColor: '#3FB950', globeRadius: 0.38, orbitCount: 2, hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['dataviz_bar_chart_stage', 'dataviz_server_rack_hologram', 'dataviz_radar_telemetry_pod', 'dataviz_neural_node_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cobalt', 'emerald_grid', 'amber_exec'], 'cyber_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const globeRadius = clamp(options.globeRadius, 0.28, 0.42, 0.34);
    const orbitCount = clampInt(options.orbitCount, 0, 3, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, globeRadius, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        cyber_cobalt: {
            ocean: '#1B3A6B',
            continent: '#4A8FE7',
            frame: '#C6D2DF',
            metal: '#3A4554',
            plinth: '#232933',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        emerald_grid: {
            ocean: '#183C3A',
            continent: '#3E9B74',
            frame: '#D4E4DF',
            metal: '#2F4240',
            plinth: '#1E2A2B',
            glass: '#9EEAD8',
            glow: '#3FB950'
        },
        amber_exec: {
            ocean: '#232B3D',
            continent: '#C99642',
            frame: '#DFD6C7',
            metal: '#52463A',
            plinth: '#26221F',
            glass: '#F5D59C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rGlobe = globeRadius * S;
    const rAtmo = rGlobe * 1.04;
    const rArch = rGlobe + 0.068 * S;
    const plinthW = 0.68 * S;
    const plinthH = 0.14 * S;
    const plinthD = 0.56 * S;
    const deckH = 0.032 * S;
    const stemH = 0.14 * S;
    const globeY = hasPedestal ? (plinthH + deckH + stemH + rArch + 0.016 * S) : 0;

    const L = strictLayout({
        S,
        rGlobe,
        rAtmo,
        rArch,
        plinthW,
        plinthH,
        plinthD,
        deckH,
        stemH,
        globeY,
        consoleW: 0.30 * S,
        consoleH: 0.10 * S,
        consoleD: 0.044 * S,
        rNode: 0.020 * S,
        rArc: 0.0068 * S,
        orbitCount,
        hasPedestal: hasPedestal ? 1 : 0
    });

    const matOcean = makeMat('mat_globe_ocean', 'primary_surface', {
        color: pal.ocean, roughness: 0.44, metalness: 0.12, hdrClearcoat: 0.55, aoAxis: 'radial'
    });
    const matContinent = makeMat('mat_globe_continent', 'secondary_trim', {
        color: pal.continent, roughness: 0.64, metalness: 0.06, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_globe_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matMetal = makeMat('mat_globe_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_globe_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_globe_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.16, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_globe_ocean) matByName.mat_globe_ocean.color.set(p.ocean);
        if (matByName.mat_globe_continent) matByName.mat_globe_continent.color.set(p.continent);
        if (matByName.mat_globe_frame) matByName.mat_globe_frame.color.set(p.frame);
        if (matByName.mat_globe_metal) matByName.mat_globe_metal.color.set(p.metal);
        if (matByName.mat_globe_plinth) matByName.mat_globe_plinth.color.set(p.plinth);
        if (matByName.mat_globe_glass) matByName.mat_globe_glass.color.set(p.glass);
        if (matByName.mat_globe_glow) {
            matByName.mat_globe_glow.color.set(g);
            setDayEmissive(matByName.mat_globe_glow, g, 0.40);
            setNightEmissive(matByName.mat_globe_glow, g, 1.45);
        }
    });

    // Helper: spherical lat/lon (degrees) to unit direction
    const sphereDir = (latDeg, lonDeg) => {
        const lat = (latDeg * Math.PI) / 180;
        const lon = (lonDeg * Math.PI) / 180;
        const cosLat = Math.cos(lat);
        return new THREE.Vector3(cosLat * Math.sin(lon), Math.sin(lat), cosLat * Math.cos(lon));
    };

    // ---- 1. Pedestal & Meridian Gimbal Cradle (Optional Structure Knob) ----
    if (hasPedestal) {
        const plinthBase = markNamedPart(makeMesh(
            'globe_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthBase.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthBase);

        const plinthDeck = markNamedPart(makeMesh(
            'globe_plinth_deck',
            makeRoundedBox(L.plinthW - 0.044 * S, L.deckH, L.plinthD - 0.044 * S, 0.014 * S, 2, roleProfile.smoothness),
            matFrame
        ));
        plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.008 * S, 0);
        animGroup.add(plinthDeck);

        const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`globe_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Front telemetry console bezel + 512px decal screen (zero burial, zero floating)
        const consoleBezel = markNamedPart(makeMesh(
            'globe_telemetry_bezel',
            makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(consoleBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matTelemetryDecal = makeCanvasDecal('mat_globe_telemetry_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('NET-GRID // LIVE', 28, 52, w - 56);
            ctx2d.fillStyle = '#D8E6F5';
            ctx2d.font = '20px monospace';
            ctx2d.fillText('NODES: 08   LINKS: 06', 28, 92, w - 56);
            const barCount = 8;
            for (let b = 0; b < barCount; b++) {
                const bh = 18 + ((b * 17 + 11) % 36);
                ctx2d.fillStyle = b % 2 === 0 ? glowHex : '#4A8FE7';
                ctx2d.fillRect(28 + b * 56, h - 24 - bh, 38, bh);
            }
        }, {
            width: 512, height: 192, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('globe_telemetry_screen', consoleBezel, matTelemetryDecal, [L.consoleW * 0.86, L.consoleH * 0.74], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Rear recessed cooling vent bay for BACK 3/4 inspection polish
        const rearVent = markNamedPart(makeMesh(
            'globe_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.50, L.plinthH * 0.56, 0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
            matMetal
        ));
        rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(rearVent);

        const rearStatusLed = makeMesh('globe_rear_status_led', makeRoundedBox(0.08 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.4), matGlow, false);
        rearStatusLed.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.010 * S);
        animGroup.add(rearStatusLed);

        // Lathe-turned pedestal column (watertight endpoints [0, y])
        const stemBotY = L.plinthH + L.deckH - 0.016 * S;
        const stemGeo = makeLatheProfile([
            [0, 0],
            [0.105 * S, 0],
            [0.095 * S, 0.025 * S],
            [0.056 * S, 0.045 * S],
            [0.046 * S, L.stemH * 0.68],
            [0.068 * S, L.stemH * 0.88],
            [0.064 * S, L.stemH + 0.022 * S],
            [0, L.stemH + 0.022 * S]
        ], lodSeg(18, 12));
        const stemMesh = markNamedPart(makeMesh('globe_cradle_stem', stemGeo, matMetal));
        stemMesh.position.set(0, stemBotY, 0);
        animGroup.add(stemMesh);

        const stemRingGeo = makeLatheProfile([
            [0, 0],
            [0.078 * S, 0],
            [0.084 * S, 0.014 * S],
            [0.078 * S, 0.028 * S],
            [0, 0.028 * S]
        ], lodSeg(18, 12));
        const stemCollar = makeMesh('globe_stem_collar', stemRingGeo, matFrame);
        stemCollar.position.set(0, stemBotY + L.stemH * 0.44, 0);
        animGroup.add(stemCollar);

        // Curved C-shaped Meridian Gimbal Arch along -Z side from South Pole to North Pole
        const archPts = [];
        const archSteps = 18;
        for (let i = 0; i <= archSteps; i++) {
            const u = i / archSteps;
            const ang = -Math.PI * 0.5 + u * Math.PI;
            archPts.push([0, L.globeY + Math.sin(ang) * L.rArch, -Math.cos(ang) * L.rArch]);
        }
        const meridianArchGeo = makeTaperedTube(archPts, 0.016 * S, lodSeg(20, 14), 8, {
            profile: 'strap', aspect: 0.55, widthHint: [1, 0, 0], capEnds: true
        });
        const meridianArch = markNamedPart(makeMesh('globe_meridian_arch', meridianArchGeo, matFrame));
        animGroup.add(meridianArch);

        // Polar axle pins connecting meridian arch cleanly into the globe poles (zero float)
        const pinLen = (L.rArch - L.rGlobe) + 0.036 * S;
        const pinGeo = makeLatheProfile([
            [0, 0],
            [0.024 * S, 0],
            [0.024 * S, 0.016 * S],
            [0.013 * S, 0.022 * S],
            [0.013 * S, pinLen],
            [0, pinLen]
        ], lodSeg(12, 8));
        const topPin = makeMesh('globe_pole_pin_top', pinGeo, matMetal);
        topPin.position.set(0, L.globeY + L.rArch + 0.008 * S, 0);
        topPin.rotation.x = Math.PI;
        const botPin = makeMesh('globe_pole_pin_bot', pinGeo, matMetal);
        botPin.position.set(0, L.globeY - L.rArch - 0.008 * S, 0);
        animGroup.add(topPin, botPin);
    }

    // ---- 2. Core Globe Pivot (Zeroed Rest Pose + Idle Spin Metadata) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: hasPedestal ? 0 : 0.018 * S, bobHz: 0.6 }
    }));

    const oceanGeo = new THREE.SphereGeometry(L.rGlobe, lodSeg(26, 18), lodSeg(18, 12));
    const oceanMesh = markNamedPart(makeMesh('globe_ocean_core', oceanGeo, matOcean));
    corePivot.add(oceanMesh);

    const atmoGeo = new THREE.SphereGeometry(L.rAtmo, lodSeg(24, 16), lodSeg(16, 12));
    const atmoMesh = makeMesh('globe_atmo_shell', atmoGeo, matGlass, false);
    atmoMesh.renderOrder = 4;
    corePivot.add(atmoMesh);

    // Latitude & Longitude structural wire bands
    const gridRingGeo = new THREE.TorusGeometry(L.rGlobe * 1.007, 0.0055 * S, 6, lodSeg(30, 20));
    const eqRing = makeMesh('globe_equator_band', gridRingGeo, matFrame, false);
    eqRing.rotation.x = Math.PI * 0.5;
    const merRingA = makeMesh('globe_meridian_band_a', gridRingGeo, matFrame, false);
    const merRingB = makeMesh('globe_meridian_band_b', gridRingGeo, matFrame, false);
    merRingB.rotation.y = Math.PI * 0.5;
    corePivot.add(eqRing, merRingA, merRingB);
    gridRingGeo.dispose();

    // Stylized raised continental relief clusters embedded into ocean sphere
    const CONTINENTS = [
        { name: 'americas_n', lat: 36, lon: -95, r: 0.115, sx: 1.15, sy: 0.90, seed: 11 },
        { name: 'americas_s', lat: -18, lon: -60, r: 0.092, sx: 0.85, sy: 1.25, seed: 23 },
        { name: 'eurasia_w', lat: 46, lon: 18, r: 0.118, sx: 1.25, sy: 0.85, seed: 37 },
        { name: 'africa', lat: 4, lon: 22, r: 0.108, sx: 0.92, sy: 1.18, seed: 49 },
        { name: 'asia_e', lat: 32, lon: 105, r: 0.125, sx: 1.30, sy: 0.95, seed: 61 },
        { name: 'oceania', lat: -24, lon: 138, r: 0.082, sx: 1.10, sy: 0.85, seed: 73 }
    ];
    const upVec = new THREE.Vector3(0, 0, 1);
    for (const c of CONTINENTS) {
        const dir = sphereDir(c.lat, c.lon);
        const contGeo = makeSmoothBlob(c.r * S * (globeRadius / 0.34), {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.16, freq: 2.2,
            scaleX: c.sx, scaleY: c.sy, scaleZ: 0.28, seed: c.seed
        });
        const contMesh = makeMesh(`globe_continent_${c.name}`, contGeo, matContinent);
        contMesh.position.copy(dir).multiplyScalar(L.rGlobe - 0.008 * S);
        contMesh.quaternion.setFromUnitVectors(upVec, dir);
        corePivot.add(contMesh);
    }

    // 8 Network Hub Nodes (metal collar embedded + glowing faceted crystal beacon)
    const NODES = [
        { id: 'nyc', lat: 40, lon: -74 },
        { id: 'sfo', lat: 37, lon: -122 },
        { id: 'sao', lat: -23, lon: -46 },
        { id: 'lon', lat: 51, lon: 0 },
        { id: 'jnb', lat: -26, lon: 28 },
        { id: 'kul', lat: 3, lon: 102 },
        { id: 'tyo', lat: 35, lon: 139 },
        { id: 'syd', lat: -33, lon: 151 }
    ];
    const nodeCollarGeo = new THREE.CylinderGeometry(L.rNode * 0.88, L.rNode * 1.15, 0.018 * S, 8);
    const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rNode * 0.78, 0)));
    const yUp = new THREE.Vector3(0, 1, 0);
    const nodeSurfacePts = {};

    for (const n of NODES) {
        const dir = sphereDir(n.lat, n.lon);
        nodeSurfacePts[n.id] = dir.clone().multiplyScalar(L.rGlobe + 0.004 * S);

        const collar = makeMesh(`globe_node_base_${n.id}`, nodeCollarGeo, matMetal);
        collar.position.copy(dir).multiplyScalar(L.rGlobe + 0.002 * S);
        collar.quaternion.setFromUnitVectors(yUp, dir);
        corePivot.add(collar);

        const gem = makeMesh(`globe_node_beacon_${n.id}`, nodeGemGeo, matGlow, false);
        gem.position.copy(dir).multiplyScalar(L.rGlobe + 0.018 * S);
        gem.quaternion.setFromUnitVectors(yUp, dir);
        corePivot.add(gem);
    }
    nodeCollarGeo.dispose();
    nodeGemGeo.dispose();

    // 6 Great-Circle Data-Link Arcs bridging hub nodes
    const LINKS = [
        ['sfo', 'nyc', 0.075],
        ['nyc', 'lon', 0.088],
        ['lon', 'kul', 0.115],
        ['kul', 'tyo', 0.072],
        ['kul', 'syd', 0.075],
        ['nyc', 'sao', 0.095]
    ];
    for (let li = 0; li < LINKS.length; li++) {
        const [aId, bId, liftFrac] = LINKS[li];
        const pA = nodeSurfacePts[aId];
        const pB = nodeSurfacePts[bId];
        const arcPts = [];
        const segs = 10;
        for (let s = 0; s <= segs; s++) {
            const t = s / segs;
            const v = new THREE.Vector3().lerpVectors(pA, pB, t).normalize();
            const archLift = Math.sin(t * Math.PI) * (liftFrac * S);
            v.multiplyScalar(L.rGlobe + 0.004 * S + archLift);
            arcPts.push([v.x, v.y, v.z]);
        }
        const arcGeo = makeTaperedTube(arcPts, L.rArc, lodSeg(12, 8), 6, { capEnds: true });
        const arcMesh = makeMesh(`globe_data_arc_${li + 1}`, arcGeo, matGlow, false);
        corePivot.add(arcMesh);
    }

    // ---- 3. Orbiting Network Rings & Relay Satellites (Structure Knob: orbitCount 0..3) ----
    const ORBIT_CFGS = [
        { rExtra: 0.135, tiltX: 0.34, tiltZ: 0.22, rpm: 14, satAng: 0.7 },
        { rExtra: 0.195, tiltX: -0.28, tiltZ: -0.34, rpm: -10, satAng: 2.8 },
        { rExtra: 0.255, tiltX: 0.20, tiltZ: -0.30, rpm: 18, satAng: 4.9 }
    ];
    const satBodyGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.038 * S, 0.008 * S, 2, 2.5);
    const satWingGeo = makeRoundedBox(0.064 * S, 0.008 * S, 0.028 * S, 0.002 * S, 2, 2.4);
    const satBeaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));

    for (let oi = 0; oi < orbitCount; oi++) {
        const cfg = ORBIT_CFGS[oi];
        const rOrbit = L.rGlobe + cfg.rExtra * S;
        const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${oi + 1}_pivot`, animGroup, [0, L.globeY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, `ring_${oi + 1}_offset`, { rot: [cfg.tiltX, 0, cfg.tiltZ], pos: [0, 0, 0] });

        const ringGeo = new THREE.TorusGeometry(rOrbit, 0.009 * S, 8, lodSeg(32, 22));
        const ringMesh = makeMesh(`globe_orbit_ring_${oi + 1}`, ringGeo, oi === 0 ? matFrame : matMetal, false);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        // Relay satellite mounted solidly on the orbital ring perimeter
        const sx = Math.cos(cfg.satAng) * rOrbit;
        const sz = Math.sin(cfg.satAng) * rOrbit;
        const satGroup = makeOffsetGroup(ringOffset, `orbit_sat_${oi + 1}_mount`, { rot: [0, -cfg.satAng, 0], pos: [sx, 0, sz] });

        const satBody = makeMesh(`globe_sat_${oi + 1}_body`, satBodyGeo, matFrame);
        satBody.userData.allowFloat = true;
        const satWingL = makeMesh(`globe_sat_${oi + 1}_wing_l`, satWingGeo, matMetal);
        satWingL.position.set(0.048 * S, 0, 0);
        satWingL.userData.allowFloat = true;
        const satWingR = makeMesh(`globe_sat_${oi + 1}_wing_r`, satWingGeo, matMetal);
        satWingR.position.set(-0.048 * S, 0, 0);
        satWingR.userData.allowFloat = true;
        const satBeacon = makeMesh(`globe_sat_${oi + 1}_beacon`, satBeaconGeo, matGlow, false);
        satBeacon.position.set(0, 0.024 * S, 0);
        satBeacon.userData.allowFloat = true;

        satGroup.add(satBody, satWingL, satWingR, satBeacon);
    }
    satBodyGeo.dispose();
    satWingGeo.dispose();
    satBeaconGeo.dispose();

    // ---- 4. Sockets & Colliders ----
    const topAnchorY = L.globeY + (hasPedestal ? L.rArch : L.rAtmo) + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_globe_network_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}