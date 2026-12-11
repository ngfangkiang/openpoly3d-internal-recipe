// Asset: spiral_sea_shell | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (static_diorama) | Vinyl-Chibi Miniature Reef Diorama

export const meta = {
    id: 'spiral_sea_shell',
    name: 'Spiral Sea Shell',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['nature_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['shell', 'seashell', 'conch', 'spiral', 'underwater', 'coral', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'coral_cream',
            options: ['coral_cream', 'nautilus_amber', 'abyssal_pearl']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.52, max: 0.96, step: 0.04 },
        whorlTurns: { type: 'number', group: 'proportion', default: 3.5, min: 2.5, max: 4.5, step: 0.5 },
        hasReefGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coral Cream Conch',
            values: { colorway: 'coral_cream', accentColor: '', spireHeight: 0.72, whorlTurns: 3.5, hasReefGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Beach Shell',
            values: { colorway: 'nautilus_amber', accentColor: '', spireHeight: 0.52, whorlTurns: 2.5, hasReefGarnish: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Reef Triton',
            values: { colorway: 'coral_cream', accentColor: '', spireHeight: 0.96, whorlTurns: 4.5, hasReefGarnish: true, nightMode: false, scale: 1.3 }
        },
        night_or_state: {
            label: 'Bioluminescent Abyssal Shell',
            values: { colorway: 'abyssal_pearl', accentColor: '#00E5FF', spireHeight: 0.76, whorlTurns: 4.0, hasReefGarnish: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Amber Nautilus Bare',
            values: { colorway: 'nautilus_amber', accentColor: '#FF9E2C', spireHeight: 0.64, whorlTurns: 3.0, hasReefGarnish: false, nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['coral_reef_cluster', 'giant_clam_pearl', 'sunken_anchor_prop', 'tropical_starfish_scatter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        bakeConvexEdgeHighlight, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_cream', 'nautilus_amber', 'abyssal_pearl'], 'coral_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.52, 0.96, 0.72);
    const whorlTurns = clamp(options.whorlTurns, 2.5, 4.5, 3.5);
    const hasReefGarnish = options.hasReefGarnish !== undefined ? Boolean(options.hasReefGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, whorlTurns, hasReefGarnish, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        coral_cream: {
            shell: '#F7E7D4',
            ridge: '#E89578',
            nacre: '#FFE4DF',
            sand: '#E2C285',
            pebble: '#7B8A96',
            coral: '#E56B6F',
            starfish: '#F4A261',
            kelp: '#3D8C6E',
            barnacle: '#D8CFC2',
            glow: '#00E5FF'
        },
        nautilus_amber: {
            shell: '#F4DFC0',
            ridge: '#B56338',
            nacre: '#FFF1D6',
            sand: '#D9B87A',
            pebble: '#6E7A85',
            coral: '#D96B43',
            starfish: '#E76F51',
            kelp: '#498467',
            barnacle: '#CFC5B4',
            glow: '#FF9E2C'
        },
        abyssal_pearl: {
            shell: '#C9D8E8',
            ridge: '#5A78A0',
            nacre: '#DCEEFF',
            sand: '#7C8A99',
            pebble: '#4F5C6B',
            coral: '#8C58B8',
            starfish: '#FF6B9D',
            kelp: '#2A7B76',
            barnacle: '#9AA8B8',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireLen: spireHeight * S,
        whorlTurns,
        rPlinth: 0.48 * S,
        plinthH: 0.11 * S,
        rApex: 0.018 * S,
        rMouth: 0.165 * S,
        rPearl: 0.068 * S,
        shellRestY: 0.25 * S,
        shellTiltX: 0.42,
        shellTiltZ: -0.26,
        shellYawY: 0.35
    });

    const matSand = makeMat('mat_shell_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matPebble = makeMat('mat_shell_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.78, metalness: 0.02, microKind: 'stone'
    });
    const matShell = makeMat('mat_shell_exterior', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone',
        aoMode: 'warm', aoBottom: 0.76, aoTop: 1.04
    });
    const matRidge = makeMat('mat_shell_ridge', 'secondary_trim', {
        color: pal.ridge, roughness: 0.36, metalness: 0.06, microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matNacre = makeMat('mat_shell_nacre', 'organic_skin', {
        color: pal.nacre, roughness: 0.14, metalness: 0.26, hdrMetalness: 0.52,
        clearcoat: 0.65, clearcoatRoughness: 0.14, surfaceFinish: 'glossy',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matCoral = makeMat('mat_shell_coral', 'cloth_accent', {
        color: pal.coral, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matStarfish = makeMat('mat_shell_starfish', 'cloth_accent', {
        color: pal.starfish, roughness: 0.56, metalness: 0.03, aoMode: 'warm'
    });
    const matKelp = makeMat('mat_shell_kelp', 'primary_surface', {
        color: pal.kelp, roughness: 0.52, metalness: 0.02
    });
    const matBarnacle = makeMat('mat_shell_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matPearl = makeMat('mat_shell_pearl', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.22, hdrMetalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shell_sand) matByName.mat_shell_sand.color.set(p.sand);
        if (matByName.mat_shell_pebble) matByName.mat_shell_pebble.color.set(p.pebble);
        if (matByName.mat_shell_exterior) matByName.mat_shell_exterior.color.set(p.shell);
        if (matByName.mat_shell_ridge) matByName.mat_shell_ridge.color.set(p.ridge);
        if (matByName.mat_shell_coral) matByName.mat_shell_coral.color.set(p.coral);
        if (matByName.mat_shell_starfish) matByName.mat_shell_starfish.color.set(p.starfish);
        if (matByName.mat_shell_kelp) matByName.mat_shell_kelp.color.set(p.kelp);
        if (matByName.mat_shell_barnacle) matByName.mat_shell_barnacle.color.set(p.barnacle);
        if (matByName.mat_shell_nacre) {
            matByName.mat_shell_nacre.color.set(p.nacre);
            setDayEmissive(matByName.mat_shell_nacre, g, 0.04);
            setNightEmissive(matByName.mat_shell_nacre, g, 0.35);
        }
        if (matByName.mat_shell_pearl) {
            matByName.mat_shell_pearl.color.set(g);
            setDayEmissive(matByName.mat_shell_pearl, g, 0.18);
            setNightEmissive(matByName.mat_shell_pearl, g, 1.45);
        }
    });

    // 1. Sculpted Sand Diorama Plinth (strictly y >= 0, two stepped tiers to avoid Z-fighting)
    const plinthPairs = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.92, L.plinthH * 0.78],
        [L.rPlinth * 0.72, L.plinthH * 0.96],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('shell_sand_plinth', makeLatheProfile(plinthPairs, lodSeg(22, 14)), matSand));
    animGroup.add(plinthMesh);

    const sandMound = makeMesh(
        'shell_sand_cushion',
        makeSmoothBlob(L.rPlinth * 0.62, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 6), amp: 0.08, freq: 2.2, scaleX: 1.08, scaleY: 0.28, scaleZ: 0.96, seed: 11 }),
        matSand
    );
    sandMound.position.set(0.02 * S, L.plinthH * 0.68, -0.02 * S);
    animGroup.add(sandMound);

    // 2. Helicospiral Sea Shell Assembly
    const shellGroup = makeGroup('shell_spiral_assembly');
    shellGroup.position.set(0.02 * S, L.shellRestY, 0.02 * S);
    shellGroup.rotation.set(L.shellTiltX, L.shellYawY, L.shellTiltZ);
    animGroup.add(shellGroup);

    const evalSpiralPoint = (t) => {
        const theta = t * L.whorlTurns * Math.PI * 2;
        const rTube = L.rApex + (L.rMouth - L.rApex) * Math.pow(t, 1.42);
        const rOrbit = rTube * 0.64 * Math.pow(t, 0.25);
        const yAxis = (0.52 - Math.pow(t, 1.12)) * L.spireLen;
        const x = Math.cos(theta) * rOrbit;
        const z = Math.sin(theta) * rOrbit;
        return { x, y: yAxis, z, theta, rTube, rOrbit };
    };

    const crossProfile = [];
    const profilePts = 12;
    for (let i = 0; i < profilePts; i++) {
        const a = (i / profilePts) * Math.PI * 2;
        const flute = 1.0 + 0.065 * Math.cos(a * 5);
        const ovalX = Math.cos(a) * flute * 1.06;
        const ovalY = Math.sin(a) * flute * 0.96;
        crossProfile.push([ovalX, ovalY]);
    }

    const sampleCount = lodSeg(46, 28);
    const spiralPath = [];
    const spiralStations = [];
    for (let i = 0; i <= sampleCount; i++) {
        const t = i / sampleCount;
        const pt = evalSpiralPoint(t);
        spiralPath.push([pt.x, pt.y, pt.z]);
        const flare = t > 0.9 ? 1.0 + (t - 0.9) * 1.35 : 1.0;
        spiralStations.push({
            t,
            profile: crossProfile,
            scaleX: pt.rTube * flare,
            scaleY: pt.rTube * flare
        });
    }

    const shellBodyGeo = bakeConvexEdgeHighlight(makeLoftSurface(spiralPath, spiralStations, {
        tubularSeg: sampleCount,
        radialSeg: lodSeg(14, 10),
        smoothCapNormals: true,
        normalHint: [0, 1, 0]
    }), 0.08, 0.55);
    const shellBodyMesh = markNamedPart(makeMesh('shell_spiral_body', shellBodyGeo, matShell));
    shellGroup.add(shellBodyMesh);

    // Sculpted Apex Protoconch Finial
    const apexPt = evalSpiralPoint(0);
    const apexCapGeo = makeLatheProfile([
        [0, -0.015 * S],
        [L.rApex * 1.15, -0.004 * S],
        [L.rApex * 0.92, 0.018 * S],
        [L.rApex * 0.45, 0.042 * S],
        [0, 0.052 * S]
    ], lodSeg(10, 8));
    const apexCap = markNamedPart(makeMesh('shell_apex_tip', apexCapGeo, matRidge));
    apexCap.position.set(apexPt.x, apexPt.y, apexPt.z);
    shellGroup.add(apexCap);

    // Continuous External Spiral Ridge Ribbon (hugs outer whorl equator)
    const ridgePts = [];
    const ridgeRadii = [];
    const ridgeSegs = lodSeg(34, 20);
    const ridgeStartT = 0.24;
    for (let i = 0; i <= ridgeSegs; i++) {
        const u = i / ridgeSegs;
        const t = ridgeStartT + u * (0.985 - ridgeStartT);
        const pt = evalSpiralPoint(t);
        const outR = pt.rOrbit + pt.rTube * 0.94;
        ridgePts.push([Math.cos(pt.theta) * outR, pt.y, Math.sin(pt.theta) * outR]);
        ridgeRadii.push((0.008 + 0.020 * Math.pow(u, 1.25)) * S);
    }
    const spiralRidgeMesh = markNamedPart(makeMesh(
        'shell_spiral_ridge',
        makeTaperedTube(ridgePts, ridgeRadii, ridgeSegs, lodSeg(8, 6), { profile: 'd_trim', normalHint: [0, 1, 0] }),
        matRidge
    ));
    shellGroup.add(spiralRidgeMesh);

    // Shoulder Tubercles / Sculpted Conch Knobs along the outer whorls (4-view silhouette polish)
    const knobGeo = makeLatheProfile([
        [0, -0.018 * S],
        [0.036 * S, -0.012 * S],
        [0.032 * S, 0.012 * S],
        [0.018 * S, 0.036 * S],
        [0, 0.046 * S]
    ], lodSeg(8, 6));
    const knobCount = Math.round(7 + L.whorlTurns);
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    for (let k = 0; k < knobCount; k++) {
        const frac = k / (knobCount - 1);
        const t = 0.42 + frac * 0.50;
        const pt = evalSpiralPoint(t);
        const outR = pt.rOrbit + pt.rTube * 0.82;
        const kx = Math.cos(pt.theta) * outR;
        const kz = Math.sin(pt.theta) * outR;
        const ky = pt.y + pt.rTube * 0.24;
        const knobScale = 0.52 + frac * 0.72;
        const knob = makeMesh(`shell_tubercle_${k + 1}`, knobGeo, matRidge);
        knob.position.set(kx, ky, kz);
        knob.scale.setScalar(knobScale);
        dirVec.set(Math.cos(pt.theta), 0.34, Math.sin(pt.theta)).normalize();
        knob.quaternion.setFromUnitVectors(upVec, dirVec);
        shellGroup.add(knob);
    }
    knobGeo.dispose();

    // Flared Aperture Nacre Lip & Lustrous Inner Throat
    const mouthPt = evalSpiralPoint(1.0);
    const prevPt = evalSpiralPoint(0.95);
    const mouthTan = new THREE.Vector3(mouthPt.x - prevPt.x, mouthPt.y - prevPt.y, mouthPt.z - prevPt.z).normalize();
    const mouthSide = new THREE.Vector3(Math.cos(mouthPt.theta), 0, Math.sin(mouthPt.theta)).normalize();
    const mouthUp = new THREE.Vector3().crossVectors(mouthSide, mouthTan).normalize();

    const lipPts = [];
    const lipRadii = [];
    const lipSteps = lodSeg(18, 12);
    const rLipLoop = L.rMouth * 1.12;
    for (let i = 0; i <= lipSteps; i++) {
        const a = (i / lipSteps) * Math.PI * 2;
        const lx = mouthPt.x + (mouthSide.x * Math.cos(a) * 1.08 + mouthUp.x * Math.sin(a) * 0.96) * rLipLoop + mouthTan.x * 0.015 * S;
        const ly = mouthPt.y + (mouthSide.y * Math.cos(a) * 1.08 + mouthUp.y * Math.sin(a) * 0.96) * rLipLoop + mouthTan.y * 0.015 * S;
        const lz = mouthPt.z + (mouthSide.z * Math.cos(a) * 1.08 + mouthUp.z * Math.sin(a) * 0.96) * rLipLoop + mouthTan.z * 0.015 * S;
        lipPts.push([lx, ly, lz]);
        lipRadii.push((0.026 + 0.008 * Math.sin(a)) * S);
    }
    const apertureLip = markNamedPart(makeMesh(
        'shell_aperture_lip',
        makeTaperedTube(lipPts, lipRadii, lipSteps, lodSeg(10, 6), { closed: true, profile: 'round' }),
        matNacre
    ));
    shellGroup.add(apertureLip);

    const throatGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rMouth * 0.96, -0.02 * S],
        [L.rMouth * 1.04, 0.02 * S],
        [L.rMouth * 0.72, 0.045 * S],
        [0, 0.032 * S]
    ], lodSeg(14, 10));
    const throatMesh = markNamedPart(makeMesh('shell_nacre_throat', throatGeo, matNacre));
    throatMesh.position.set(mouthPt.x - mouthTan.x * 0.02 * S, mouthPt.y - mouthTan.y * 0.02 * S, mouthPt.z - mouthTan.z * 0.02 * S);
    throatMesh.quaternion.setFromUnitVectors(upVec, mouthTan);
    shellGroup.add(throatMesh);

    // 3. Grounded Seabed Pebbles & Kelp Blades (always present for >= 16 authored meshes in all presets)
    const pebbleConfigs = [
        [0.30 * S, 0.22 * S, 0.052 * S, 1.35, 0.56, 1.05],
        [-0.31 * S, 0.16 * S, 0.044 * S, 1.20, 0.52, 1.15],
        [-0.24 * S, -0.28 * S, 0.058 * S, 1.40, 0.60, 0.98],
        [0.26 * S, -0.26 * S, 0.048 * S, 1.18, 0.55, 1.22],
        [0.04 * S, 0.34 * S, 0.038 * S, 1.30, 0.48, 0.95]
    ];
    for (let i = 0; i < pebbleConfigs.length; i++) {
        const [px, pz, rPeb, sx, sy, sz] = pebbleConfigs[i];
        const pebGeo = makeSmoothBlob(rPeb, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + i * 7 });
        const peb = makeMesh(`seabed_pebble_${i + 1}`, pebGeo, matPebble);
        peb.position.set(px, L.plinthH * 0.82, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    const kelpSpecs = [
        {
            name: 'seabed_kelp_back_l',
            pts: [
                [-0.22 * S, L.plinthH * 0.65, -0.20 * S],
                [-0.26 * S, L.plinthH + 0.11 * S, -0.24 * S],
                [-0.21 * S, L.plinthH + 0.22 * S, -0.20 * S],
                [-0.27 * S, L.plinthH + 0.32 * S, -0.22 * S]
            ]
        },
        {
            name: 'seabed_kelp_back_r',
            pts: [
                [0.20 * S, L.plinthH * 0.65, -0.24 * S],
                [0.24 * S, L.plinthH + 0.09 * S, -0.27 * S],
                [0.19 * S, L.plinthH + 0.19 * S, -0.23 * S],
                [0.23 * S, L.plinthH + 0.27 * S, -0.26 * S]
            ]
        }
    ];
    for (const ks of kelpSpecs) {
        const kelpGeo = makeTaperedTube(ks.pts, [0.022 * S, 0.026 * S, 0.018 * S, 0.005 * S], lodSeg(12, 8), lodSeg(6, 5), {
            profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(ks.name, kelpGeo, matKelp)));
    }

    // 4. Optional Reef Garnish (Bioluminescent Pearl, Barnacles, Branching Coral, Sea Star)
    if (hasReefGarnish) {
        // Bioluminescent Pearl nestled inside the aperture throat
        const pearlGeo = makeSmoothBlob(L.rPearl, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.015, seed: 91 });
        const pearlMesh = markNamedPart(makeMesh('shell_nacre_pearl', pearlGeo, matPearl));
        pearlMesh.position.set(
            mouthPt.x + mouthTan.x * 0.028 * S - mouthUp.x * 0.024 * S,
            mouthPt.y + mouthTan.y * 0.028 * S - mouthUp.y * 0.024 * S,
            mouthPt.z + mouthTan.z * 0.028 * S - mouthUp.z * 0.024 * S
        );
        shellGroup.add(pearlMesh);

        // Calcified Barnacle Cluster on upper-back flank of main whorl
        const barnacleGeo = makeLatheProfile([
            [0, -0.012 * S],
            [0.032 * S, -0.008 * S],
            [0.026 * S, 0.014 * S],
            [0.017 * S, 0.026 * S],
            [0.011 * S, 0.022 * S],
            [0, 0.014 * S]
        ], lodSeg(10, 6));
        const barnacleSpecs = [
            [0.68, 0.35, 1.05],
            [0.73, 0.65, 0.82],
            [0.63, 0.12, 0.74],
            [0.78, 0.25, 0.66]
        ];
        for (let b = 0; b < barnacleSpecs.length; b++) {
            const [bt, elevBias, bScale] = barnacleSpecs[b];
            const bpt = evalSpiralPoint(bt);
            const rOut = bpt.rOrbit + bpt.rTube * 0.88;
            const bMesh = makeMesh(`shell_barnacle_${b + 1}`, barnacleGeo, matBarnacle);
            bMesh.position.set(Math.cos(bpt.theta) * rOut, bpt.y + bpt.rTube * elevBias * 0.45, Math.sin(bpt.theta) * rOut);
            bMesh.scale.setScalar(bScale);
            dirVec.set(Math.cos(bpt.theta), elevBias, Math.sin(bpt.theta)).normalize();
            bMesh.quaternion.setFromUnitVectors(upVec, dirVec);
            shellGroup.add(bMesh);
        }
        barnacleGeo.dispose();

        // Asymmetric Branching Coral Sprig rooted on left-rear plinth
        const coralGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0, 0.14 * S, 0], r: [0.042 * S, 0.030 * S] },
            { op: 'add', a: [0, 0.09 * S, 0], b: [-0.08 * S, 0.21 * S, 0.03 * S], r: [0.028 * S, 0.022 * S] },
            { op: 'add', a: [0, 0.11 * S, 0], b: [0.07 * S, 0.23 * S, -0.03 * S], r: [0.026 * S, 0.020 * S] },
            { op: 'add', a: [-0.04 * S, 0.15 * S, 0.01 * S], b: [-0.02 * S, 0.26 * S, 0.06 * S], r: [0.022 * S, 0.018 * S] }
        ], { resolution: lodSeg(14, 10), blend: 0.028 * S, noiseAmp: 0.008 * S, creaseAO: 0.25, seed: 55 });
        const coralMesh = markNamedPart(makeMesh('reef_coral_sprig', coralGeo, matCoral));
        coralMesh.position.set(-0.27 * S, L.plinthH * 0.72, -0.10 * S);
        coralMesh.rotation.y = 0.45;
        animGroup.add(coralMesh);

        // Chunky Vinyl 5-Arm Sea Star resting on front-left sand plinth
        const starGroup = makeGroup('reef_sea_star_group');
        starGroup.position.set(-0.20 * S, L.plinthH * 0.92, 0.24 * S);
        starGroup.rotation.set(0.08, 0.62, -0.05);
        const starHub = markNamedPart(makeMesh(
            'reef_sea_star_hub',
            makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 73 }),
            matStarfish
        ));
        starGroup.add(starHub);
        for (let a = 0; a < 5; a++) {
            const ang = (a / 5) * Math.PI * 2;
            const armPts = [
                [0, 0, 0],
                [Math.cos(ang) * 0.055 * S, 0.004 * S, Math.sin(ang) * 0.055 * S],
                [Math.cos(ang) * 0.105 * S, -0.004 * S, Math.sin(ang) * 0.105 * S]
            ];
            const armGeo = makeTaperedTube(armPts, [0.026 * S, 0.019 * S, 0.007 * S], lodSeg(6, 5), lodSeg(6, 5), {
                profile: 'round', capEnds: true
            });
            starGroup.add(makeMesh(`reef_sea_star_arm_${a + 1}`, armGeo, matStarfish));
        }
        animGroup.add(starGroup);
    }

    // 5. Sockets & Analytical Colliders
    const mouthWorld = new THREE.Vector3(mouthPt.x, mouthPt.y, mouthPt.z);
    shellGroup.updateMatrixWorld(true);
    mouthWorld.applyMatrix4(shellGroup.matrix);

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.shellRestY + L.spireLen * 0.56, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('aperture_slot', animGroup, [mouthWorld.x, mouthWorld.y, mouthWorld.z], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_spiral_sea_shell_bounds', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(shellGroup, { name: 'col_spiral_shell_body', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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