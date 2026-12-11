// Asset: kirov_airship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft (Armored Heavy Dirigible Bomber)
// Rig: wheeled_vehicle (fuselage_pivot -> prop_*_pivot, rudder_pivot, bomb_bay_l/r_pivot, spotlight_pivot)

export const meta = {
    id: 'kirov_airship',
    name: 'Kirov Armored Airship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_airship', 'openable_bomb_bay', 'spinning_propellers'],
    sceneTags: ['airship', 'dirigible', 'zeppelin', 'military', 'bomber', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_vanguard', options: ['crimson_vanguard', 'iron_dreadnought', 'brass_imperial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        envelopeLength: { type: 'number', group: 'proportion', default: 5.8, min: 5.0, max: 6.8, step: 0.2 },
        engineConfig: { type: 'select', group: 'structure', default: 'twin_pod', options: ['twin_pod', 'quad_pod'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Vanguard', values: { colorway: 'crimson_vanguard', accentColor: '', envelopeLength: 5.8, engineConfig: 'twin_pod', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout', values: { colorway: 'iron_dreadnought', accentColor: '', envelopeLength: 5.0, engineConfig: 'twin_pod', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Dreadnought', values: { colorway: 'crimson_vanguard', accentColor: '', envelopeLength: 6.8, engineConfig: 'quad_pod', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Raid Quad', values: { colorway: 'iron_dreadnought', accentColor: '#FF9E2C', envelopeLength: 5.8, engineConfig: 'quad_pod', openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brass Imperial Quad', values: { colorway: 'brass_imperial', accentColor: '#00E5FF', envelopeLength: 6.2, engineConfig: 'quad_pod', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_radar_truck', 'flak_aa_turret', 'heavy_bomb_ordnance', 'airship_mooring_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_vanguard', 'iron_dreadnought', 'brass_imperial'], 'crimson_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const envelopeLength = clamp(options.envelopeLength, 5.0, 6.8, 5.8);
    const engineConfig = pick(options.engineConfig, ['twin_pod', 'quad_pod'], 'twin_pod');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, envelopeLength, engineConfig, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_vanguard: { env: '#8F2932', armor: '#3A414A', brass: '#D4A24C', stripe: '#E8C56B', dark: '#242930', light: '#FF9E2C' },
        iron_dreadnought: { env: '#4E5763', armor: '#2A3038', brass: '#9AA6B4', stripe: '#C93B4B', dark: '#1B1F26', light: '#00E5FF' },
        brass_imperial: { env: '#B68B4C', armor: '#3E362E', brass: '#E2B857', stripe: '#8F2932', dark: '#27221E', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_vanguard;
    const lightHex = resolveHex(accentColor, pal.light);
    const isQuad = engineConfig === 'quad_pod';

    const envLen = envelopeLength * S;
    const envHalfL = envLen * 0.5;
    const rEnv = 1.16 * S;
    const skidH = 0.20 * S;
    const gondolaH = 0.76 * S;
    const gondolaW = 0.88 * S;
    const gondolaLen = envLen * 0.44;
    const gondolaZ = 0.14 * envHalfL;
    const gondolaTopY = skidH + gondolaH;
    const cabinClearance = 0.34 * S;
    const envCenterY = gondolaTopY + cabinClearance + rEnv;

    const L = strictLayout({
        S,
        envLen,
        envHalfL,
        rEnv,
        envCenterY,
        skidH,
        gondolaH,
        gondolaW,
        gondolaLen,
        gondolaZ,
        gondolaTopY,
        cabinClearance,
        bridgeLen: 0.74 * S,
        bridgeW: 0.78 * S,
        podX: rEnv + 0.56 * S,
        podY: gondolaTopY + cabinClearance * 0.65,
        podFwdZ: gondolaZ + (isQuad ? 0.48 * S : 0.08 * S),
        podAftZ: gondolaZ - 0.68 * S,
        rPod: 0.22 * S,
        podLen: 0.92 * S,
        rProp: 0.44 * S,
        finRootZ: -envHalfL * 0.54,
        finTipZ: -envHalfL * 0.94,
        finSpan: 1.02 * S,
        bayW: 0.56 * S,
        bayLen: 1.04 * S,
        bayZ: gondolaZ - 0.16 * S,
        isQuad
    });

    const evalEnvRadius = (zNorm) => {
        const u = Math.max(-1, Math.min(1, zNorm));
        const t = (u + 1) * 0.5;
        if (t <= 0 || t >= 1) return 0;
        const shaped = Math.pow(Math.sin(Math.pow(t, 0.74) * Math.PI), 0.76);
        return L.rEnv * shaped;
    };

    const matEnv = makeMat('mat_kirov_envelope', 'primary_surface', {
        color: pal.env, roughness: 0.62, metalness: 0.06,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_kirov_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_kirov_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_kirov_iron', 'metal_hardware', {
        color: pal.dark, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matProp = makeMat('mat_kirov_prop', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matStripe = makeMat('mat_kirov_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.50, metalness: 0.10
    });
    const matGlass = makeMat('mat_kirov_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_kirov_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_kirov_beacon', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const sharkDecalMat = makeCanvasDecal('mat_kirov_shark_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.fillStyle = '#1A1D22';
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.58);
        ctx.quadraticCurveTo(w * 0.52, h * 0.16, w * 0.94, h * 0.50);
        ctx.quadraticCurveTo(w * 0.54, h * 0.88, w * 0.08, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#C93B4B';
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        const toothCount = 7;
        for (let i = 0; i < toothCount; i++) {
            const x0 = w * (0.18 + i * 0.095);
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.44);
            ctx.lineTo(x0 + w * 0.045, h * 0.62);
            ctx.lineTo(x0 + w * 0.088, h * 0.44);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8C56B';
        ctx.beginPath();
        ctx.arc(w * 0.68, h * 0.25, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1A1D22';
        ctx.beginPath();
        ctx.arc(w * 0.70, h * 0.25, w * 0.032, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06 });

    const dorsalDecalMat = makeCanvasDecal('mat_kirov_dorsal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8C56B';
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.14);
        ctx.fillRect(w * 0.08, h * 0.72, w * 0.84, h * 0.14);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('K-01', w * 0.5, h * 0.50, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.06 });

    const helmConsoleDecal = makeCanvasDecal('mat_kirov_helm_ui', (ctx, w, h) => {
        ctx.fillStyle = '#141C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.50, h * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.58, h * 0.28, w * 0.30, h * 0.14);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('ALT 1200M', w * 0.58, h * 0.68, w * 0.32);
    }, { width: 256, height: 128, transparent: false, emissive: '#00E5FF', dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_vanguard;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_kirov_envelope) matByName.mat_kirov_envelope.color.set(p.env);
        if (matByName.mat_kirov_armor) matByName.mat_kirov_armor.color.set(p.armor);
        if (matByName.mat_kirov_brass) matByName.mat_kirov_brass.color.set(p.brass);
        if (matByName.mat_kirov_stripe) matByName.mat_kirov_stripe.color.set(p.stripe);
        if (matByName.mat_kirov_iron) matByName.mat_kirov_iron.color.set(p.dark);
        if (matByName.mat_kirov_light) {
            matByName.mat_kirov_light.color.set(lx);
            setDayEmissive(matByName.mat_kirov_light, lx, 0.28);
            setNightEmissive(matByName.mat_kirov_light, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Primary Gas Envelope (Watertight Lathe Profile along +Z)
    const envPairs = [[0, -L.envHalfL]];
    const envSteps = lodSeg(26, 16);
    for (let i = 1; i < envSteps; i++) {
        const zNorm = -1 + (2 * i) / envSteps;
        envPairs.push([evalEnvRadius(zNorm), zNorm * L.envHalfL]);
    }
    envPairs.push([0, L.envHalfL]);
    const envGeo = makeLatheProfile(envPairs, lodSeg(28, 18), null, 42);
    envGeo.rotateX(Math.PI * 0.5);
    const envelopeMesh = markNamedPart(makeMesh('airship_envelope', envGeo, matEnv));
    envelopeMesh.position.set(0, L.envCenterY, 0);
    fuselagePivot.add(envelopeMesh);
    envGeo.dispose();

    // Armored Nose Cap + Mooring Spike
    const nosePairs = [[0, L.envHalfL * 0.80]];
    for (let i = 0; i <= 7; i++) {
        const zNorm = 0.80 + (0.20 * i) / 7;
        const r = Math.max(0.02 * S, evalEnvRadius(zNorm) + 0.028 * S);
        nosePairs.push([r, zNorm * L.envHalfL]);
    }
    nosePairs.push([0.14 * S, L.envHalfL + 0.04 * S], [0.055 * S, L.envHalfL + 0.26 * S], [0, L.envHalfL + 0.30 * S]);
    const noseGeo = makeLatheProfile(nosePairs, lodSeg(22, 14), null, 38);
    noseGeo.rotateX(Math.PI * 0.5);
    const noseCap = markNamedPart(makeMesh('nose_armor_cap', noseGeo, matArmor));
    noseCap.position.set(0, L.envCenterY, 0);
    fuselagePivot.add(noseCap);
    noseGeo.dispose();

    const noseCollarR = evalEnvRadius(0.80) + 0.036 * S;
    const noseCollarGeo = new THREE.TorusGeometry(noseCollarR, 0.042 * S, 8, lodSeg(24, 14));
    const noseCollar = makeMesh('nose_brass_collar', noseCollarGeo, matBrass);
    noseCollar.position.set(0, L.envCenterY, L.envHalfL * 0.80);
    fuselagePivot.add(noseCollar);
    noseCollarGeo.dispose();

    // Structural Circumferential Ribs & Longitudinal Armored Strakes
    const ribFracs = [-0.54, -0.20, 0.14, 0.48];
    for (let i = 0; i < ribFracs.length; i++) {
        const zNorm = ribFracs[i];
        const rRing = evalEnvRadius(zNorm) + 0.018 * S;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.036 * S, 7, lodSeg(24, 14));
        const ringMesh = makeMesh(`envelope_rib_${i + 1}`, ringGeo, i % 2 === 0 ? matBrass : matArmor);
        ringMesh.position.set(0, L.envCenterY, zNorm * L.envHalfL);
        fuselagePivot.add(ringMesh);
        ringGeo.dispose();
    }

    // Dorsal Armored Spine, Vent Bays & Top-Down Detail
    const spinePts = [];
    const spineStations = [];
    const spineFracs = [-0.66, -0.30, 0.05, 0.40, 0.72];
    for (let i = 0; i < spineFracs.length; i++) {
        const zn = spineFracs[i];
        const t = i / (spineFracs.length - 1);
        const yTop = L.envCenterY + evalEnvRadius(zn) - 0.025 * S;
        spinePts.push([0, yTop, zn * L.envHalfL]);
        spineStations.push({ t, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.24 * S });
    }
    const spineGeo = makeLoftSurface(spinePts, spineStations, {
        tubularSeg: lodSeg(16, 10), radialSeg: 10, closed: true,
        normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
    });
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_armor_spine', spineGeo, matArmor)));
    spineGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const zn = -0.32 + i * 0.34;
        const ventY = L.envCenterY + evalEnvRadius(zn) + 0.075 * S;
        const vent = makeMesh(`dorsal_vent_${i + 1}`, makeRecessedPanel(0.32 * S, 0.07 * S, 0.42 * S, 0.035 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }), matDarkIron);
        vent.position.set(0, ventY, zn * L.envHalfL);
        fuselagePivot.add(vent);
    }

    // Side Armor Belt Strakes (Left & Right)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const strakePts = [];
        const strakeStations = [];
        for (let i = 0; i < 5; i++) {
            const zn = -0.52 + i * 0.30;
            const t = i / 4;
            const xEdge = sgn * (evalEnvRadius(zn) - 0.015 * S);
            strakePts.push([xEdge, L.envCenterY - 0.06 * S, zn * L.envHalfL]);
            strakeStations.push({ t, profile: 'rect', scaleX: 0.08 * S, scaleY: 0.14 * S });
        }
        const strakeGeo = makeLoftSurface(strakePts, strakeStations, {
            tubularSeg: 12, radialSeg: 8, closed: true,
            normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
        });
        fuselagePivot.add(makeMesh(`flank_armor_strake_${side}`, strakeGeo, matStripe));
        strakeGeo.dispose();
    }

    // Decals: Iconic Shark-Mouth Flanks & Dorsal K-01 Marking
    mountSurfaceDecal('decal_shark_l', envelopeMesh, sharkDecalMat, [1.45 * S, 0.72 * S], {
        face: '+x', surfaceOffset: 0.006, offsetUV: [0.68 * S, 0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_shark_r', envelopeMesh, sharkDecalMat, [1.45 * S, 0.72 * S], {
        face: '-x', surfaceOffset: 0.006, offsetUV: [-0.68 * S, 0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_dorsal_id', envelopeMesh, dorsalDecalMat, [0.96 * S, 0.48 * S], {
        face: '+y', surfaceOffset: 0.006, offsetUV: [0, 0.32 * S], conformToSurface: 'auto', parent: fuselagePivot
    });

    // 2. Armored Gondola & Open-Pillar 3-Sided Glazed Wheelhouse
    const gondolaBodyLen = L.gondolaLen - L.bridgeLen;
    const gondolaBodyZ = L.gondolaZ - L.bridgeLen * 0.5;
    const gondolaHullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW, L.gondolaH * 0.74, gondolaBodyLen, 0.06 * S, 2, 2.4, 1.08));
    const gondolaHull = markNamedPart(makeMesh('gondola_armored_hull', gondolaHullGeo, matArmor));
    gondolaHull.position.set(0, L.skidH + L.gondolaH * 0.44, gondolaBodyZ);
    fuselagePivot.add(gondolaHull);
    gondolaHullGeo.dispose();

    const gondolaRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 1.04, 0.14 * S, L.gondolaLen * 0.96, 0.025 * S, 2, 2.5));
    const gondolaRoof = makeMesh('gondola_roof_deck', gondolaRoofGeo, matBrass);
    gondolaRoof.position.set(0, L.gondolaTopY - 0.05 * S, L.gondolaZ - 0.04 * S);
    fuselagePivot.add(gondolaRoof);
    gondolaRoofGeo.dispose();

    // Forward 3-Sided Glazed Wheelhouse (Open-Pillar, aoOccluder = false on glass)
    const bridgeFrontZ = L.gondolaZ + L.gondolaLen * 0.5;
    const bridgeRearZ = bridgeFrontZ - L.bridgeLen;
    const bridgeMidZ = (bridgeFrontZ + bridgeRearZ) * 0.5;
    const sillTopY = L.skidH + L.gondolaH * 0.42;
    const bridgeRoofBotY = L.gondolaTopY - 0.11 * S;

    const bridgeBase = makeMesh('bridge_lower_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.gondolaH * 0.42, L.bridgeLen + 0.08 * S, 0.04 * S, 2, 2.5)), matArmor);
    bridgeBase.position.set(0, L.skidH + L.gondolaH * 0.21, bridgeMidZ);
    fuselagePivot.add(bridgeBase);

    const bridgeVisor = makeMesh('bridge_brow_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 1.08, 0.07 * S, L.bridgeLen * 0.42, 0.015 * S, 2, 2.6)), matDarkIron);
    bridgeVisor.position.set(0, L.gondolaTopY - 0.02 * S, bridgeFrontZ - 0.04 * S);
    fuselagePivot.add(bridgeVisor);

    // 4 Open Corner Pillars Framing the 3-Sided Wheelhouse
    const pillarCoords = [
        [L.bridgeW * 0.44, bridgeFrontZ - 0.06 * S],
        [-L.bridgeW * 0.44, bridgeFrontZ - 0.06 * S],
        [L.bridgeW * 0.44, bridgeRearZ + 0.06 * S],
        [-L.bridgeW * 0.44, bridgeRearZ + 0.06 * S]
    ];
    for (let i = 0; i < pillarCoords.length; i++) {
        const [px, pz] = pillarCoords[i];
        makeStrutBetween(`bridge_pillar_${i + 1}`, [px, sillTopY, pz], [px, bridgeRoofBotY, pz], 0.032 * S, matBrass, { embed: 0.03 * S, parent: fuselagePivot });
    }

    const glassH = bridgeRoofBotY - sillTopY;
    const glassMidY = (bridgeRoofBotY + sillTopY) * 0.5;
    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeW * 0.84, glassH * 0.94, 0.022 * S, 0.005 * S, 1, 2.8), matGlass, false);
    frontGlass.position.set(0, glassMidY, bridgeFrontZ - 0.055 * S);
    frontGlass.userData.aoOccluder = false;
    fuselagePivot.add(frontGlass);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideGlass = makeMesh(`bridge_glass_${side}`, makeRoundedBox(0.022 * S, glassH * 0.94, L.bridgeLen * 0.82, 0.005 * S, 1, 2.8), matGlass, false);
        sideGlass.position.set(sgn * (L.bridgeW * 0.435), glassMidY, bridgeMidZ);
        sideGlass.userData.aoOccluder = false;
        fuselagePivot.add(sideGlass);
    }

    // Interior Helm Console & Captain Seat inside Wheelhouse
    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(L.bridgeW * 0.56, 0.16 * S, 0.18 * S, 0.018 * S, 1, 2.5), matDarkIron);
    helmConsole.position.set(0, sillTopY + 0.08 * S, bridgeFrontZ - 0.20 * S);
    fuselagePivot.add(helmConsole);
    mountSurfaceDecal('bridge_helm_screen', helmConsole, helmConsoleDecal, [0.34 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.004, parent: fuselagePivot
    });

    const helmWheelGeo = new THREE.TorusGeometry(0.095 * S, 0.015 * S, 6, 12);
    const helmWheel = makeMesh('bridge_helm_wheel', helmWheelGeo, matBrass);
    helmWheel.position.set(0, sillTopY + 0.22 * S, bridgeFrontZ - 0.30 * S);
    helmWheel.rotation.x = -0.35;
    fuselagePivot.add(helmWheel);
    helmWheelGeo.dispose();

    const captainSeat = makeMesh('bridge_captain_seat', makeRoundedBox(0.24 * S, 0.30 * S, 0.22 * S, 0.03 * S, 1, 2.4), matStripe);
    captainSeat.position.set(0, sillTopY + 0.14 * S, bridgeMidZ - 0.10 * S);
    fuselagePivot.add(captainSeat);

    // Aft Gondola Exhaust Stacks & Rear Deck Rail (Back-3/4 Polish)
    const gondolaRearZ = L.gondolaZ - L.gondolaLen * 0.5;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(
            `gondola_exhaust_${side}`,
            [sgn * (L.gondolaW * 0.34), L.gondolaTopY - 0.12 * S, gondolaRearZ + 0.22 * S],
            [sgn * (L.gondolaW * 0.44), L.gondolaTopY + 0.32 * S, gondolaRearZ - 0.10 * S],
            [0.048 * S, 0.038 * S],
            matDarkIron,
            { embed: 0.03 * S, parent: fuselagePivot }
        );
    }

    // Twin Heavy Landing Skids under Gondola (Ground Contact)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skidX = sgn * (L.gondolaW * 0.42);
        const skidBeam = makeMesh(`landing_skid_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.075 * S, L.gondolaLen * 0.86, 0.018 * S, 2, 2.6)), matDarkIron);
        skidBeam.position.set(skidX, 0.038 * S, L.gondolaZ - 0.02 * S);
        fuselagePivot.add(skidBeam);
        for (const zOff of [-0.72 * S, 0.62 * S]) {
            makeStrutBetween(`skid_leg_${side}_${zOff > 0 ? 'f' : 'r'}`, [skidX, 0.06 * S, L.gondolaZ + zOff], [skidX * 0.86, L.skidH + 0.06 * S, L.gondolaZ + zOff * 0.92], 0.034 * S, matBrass, { embed: 0.025 * S, parent: fuselagePivot });
        }
    }

    // 3. Articulated Ventral Bomb Bay & Internal Heavy Ordnance
    const bayRecess = makeMesh('bomb_bay_cavity', makeRecessedPanel(L.bayW, 0.16 * S, L.bayLen, 0.05 * S, 0.11 * S, 0.01 * S, { upAxis: '-y' }), matDarkIron);
    bayRecess.position.set(0, L.skidH + 0.08 * S, L.bayZ);
    fuselagePivot.add(bayRecess);

    const bombPairs = [[0, -0.22 * S], [0.065 * S, -0.14 * S], [0.095 * S, 0.02 * S], [0.085 * S, 0.14 * S], [0.035 * S, 0.22 * S], [0, 0.24 * S]];
    const bombGeo = makeLatheProfile(bombPairs, 12);
    bombGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const bx = (i - 1) * 0.15 * S;
        const bombMesh = makeMesh(`bay_bomb_${i + 1}`, bombGeo, i === 1 ? matStripe : matDarkIron);
        bombMesh.position.set(bx, L.skidH + 0.06 * S, L.bayZ);
        fuselagePivot.add(bombMesh);
    }
    bombGeo.dispose();

    const maxBayDeg = 72;
    const bayOpenRad = (openAmount * maxBayDeg * Math.PI) / 180;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bayPivot = markNamedPart(mountPivotAtLocal(`bomb_bay_${side}_pivot`, fuselagePivot, [sgn * (L.bayW * 0.5), L.skidH + 0.03 * S, L.bayZ], {
            role: 'hatch_hinge', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-maxBayDeg, 0] : [0, maxBayDeg] },
            defaultOpenRatio: openAmount
        }));
        const bayOffset = makeOffsetGroup(bayPivot, `bomb_bay_${side}_offset`, { rot: [0, 0, -sgn * bayOpenRad] });
        const doorLeaf = makeMesh(`bomb_bay_door_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.49, 0.036 * S, L.bayLen * 0.94, 0.008 * S, 1, 2.6)), matArmor);
        doorLeaf.position.set(-sgn * (L.bayW * 0.25), -0.01 * S, 0);
        bayOffset.add(doorLeaf);
    }

    // 4. Rigging Suspension Struts (Gondola -> Envelope Girth Rings, embed >= 0.03 * S)
    const rigZFracs = [-0.20, 0.14, 0.48];
    for (let i = 0; i < rigZFracs.length; i++) {
        const zn = rigZFracs[i];
        const zEnv = zn * L.envHalfL;
        const rAtZ = evalEnvRadius(zn);
        const zGond = Math.max(gondolaRearZ + 0.16 * S, Math.min(bridgeFrontZ - 0.18 * S, zEnv));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pBot = [sgn * (L.gondolaW * 0.44), L.gondolaTopY - 0.02 * S, zGond];
            const pTop = [sgn * (rAtZ * 0.54), L.envCenterY - rAtZ * 0.80, zEnv];
            makeStrutBetween(`rigging_strut_${i + 1}_${side}`, pBot, pTop, 0.034 * S, matDarkIron, { embed: 0.045 * S, parent: fuselagePivot });
        }
    }

    // 5. Outboard Engine Nacelles & Spinning Propellers (twin_pod / quad_pod)
    const podGeo = makeLatheProfile([
        [0, -L.podLen * 0.5],
        [L.rPod * 0.68, -L.podLen * 0.44],
        [L.rPod, -L.podLen * 0.18],
        [L.rPod * 1.04, L.podLen * 0.18],
        [L.rPod * 0.86, L.podLen * 0.42],
        [L.rPod * 0.44, L.podLen * 0.50],
        [0, L.podLen * 0.50]
    ], lodSeg(18, 12));
    podGeo.rotateX(Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.085 * S, -0.04 * S],
        [0.095 * S, 0.06 * S],
        [0, 0.08 * S]
    ], 12);
    spinnerGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.rProp * 0.92, 0.022 * S, 0.008 * S, 1, 2.5, 0.82));
    const podRows = isQuad ? [['f', L.podFwdZ], ['r', L.podAftZ]] : [['f', L.podFwdZ]];
    let thrusterIdx = 0;

    for (const [rowTag, pz] of podRows) {
        const zn = Math.max(-0.85, Math.min(0.85, pz / L.envHalfL));
        const rEnvAtZ = evalEnvRadius(zn);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const px = sgn * L.podX;

            // Outrigger Pylon + Upper Diagonal Brace Strut
            makeStrutBetween(
                `engine_pylon_${rowTag}${side}`,
                [sgn * (L.gondolaW * 0.42), L.gondolaTopY - 0.14 * S, pz],
                [px, L.podY, pz],
                [0.065 * S, 0.048 * S],
                matArmor,
                { embed: 0.05 * S, parent: fuselagePivot }
            );
            makeStrutBetween(
                `engine_brace_${rowTag}${side}`,
                [sgn * (rEnvAtZ * 0.78), L.envCenterY - rEnvAtZ * 0.52, pz],
                [px, L.podY + L.rPod * 0.65, pz],
                0.032 * S,
                matBrass,
                { embed: 0.045 * S, parent: fuselagePivot }
            );

            // Armored Engine Pod Housing + Glowing Intake Ring
            const podMesh = markNamedPart(makeMesh(`engine_pod_${rowTag}${side}`, podGeo, matArmor));
            podMesh.position.set(px, L.podY, pz);
            fuselagePivot.add(podMesh);

            const intakeRing = makeMesh(`engine_intake_${rowTag}${side}`, makeRoundedBox(L.rPod * 1.12, L.rPod * 1.12, 0.06 * S, 0.02 * S, 1, 2.5), matBrass);
            intakeRing.position.set(px, L.podY, pz + L.podLen * 0.36);
            fuselagePivot.add(intakeRing);

            const coreGlow = makeMesh(`engine_core_${rowTag}${side}`, makeRoundedBox(L.rPod * 0.64, L.rPod * 0.64, 0.04 * S, 0.015 * S, 1, 2.5), matLight, false);
            coreGlow.position.set(px, L.podY, pz + L.podLen * 0.45);
            fuselagePivot.add(coreGlow);

            // Centered Aft Spinning Propeller Pivot
            const propPivot = markNamedPart(mountPivotAtLocal(`prop_${rowTag}${side}_pivot`, fuselagePivot, [px, L.podY, pz - L.podLen * 0.54], {
                role: 'rotor_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: sgn > 0 ? 160 : -160, spinAxis: 'z' }
            }));
            propPivot.add(makeMesh(`prop_spinner_${rowTag}${side}`, spinnerGeo, matBrass));
            for (let b = 0; b < 4; b++) {
                const ang = (b * Math.PI) * 0.5 + 0.35;
                const bladeHolder = makeOffsetGroup(propPivot, `prop_blade_holder_${rowTag}${side}_${b + 1}`, { rot: [0, 0, ang] });
                const bladeMesh = makeMesh(`prop_blade_${rowTag}${side}_${b + 1}`, bladeGeo, matProp);
                bladeMesh.position.set(0, L.rProp * 0.52, 0);
                bladeMesh.rotation.y = sgn * 0.28;
                bladeHolder.add(bladeMesh);
            }

            thrusterIdx += 1;
            addSocket(`thruster_fx_${thrusterIdx}`, fuselagePivot, [px, L.podY, pz - L.podLen * 0.62], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        }
    }
    podGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();

    // 6. Cruciform Armored Tail Fins & Articulated Rudder
    const finChordRoot = Math.abs(L.finTipZ - L.finRootZ);
    const finChordTip = finChordRoot * 0.54;
    const finMidZ = (L.finRootZ + L.finTipZ) * 0.5;
    const rTailRoot = evalEnvRadius(L.finRootZ / L.envHalfL);

    // Horizontal Stabilizers (+X, -X)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hPts = [
            [sgn * (rTailRoot * 0.45), L.envCenterY, finMidZ + 0.08 * S],
            [sgn * (rTailRoot * 0.65 + L.finSpan), L.envCenterY, L.finTipZ + 0.16 * S]
        ];
        const hFinGeo = makeLoftSurface(hPts, [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: finChordRoot },
            { t: 1, profile: 'airfoil', thickness: 0.06 * S, chord: finChordTip }
        ], { tubularSeg: 8, radialSeg: 10, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(markNamedPart(makeMesh(`tail_fin_h_${side}`, hFinGeo, matArmor)));
        hFinGeo.dispose();

        makeStrutBetween(
            `tail_brace_${side}`,
            [sgn * (rTailRoot * 0.72), L.envCenterY - 0.34 * S, L.finRootZ + 0.14 * S],
            [sgn * (rTailRoot * 0.65 + L.finSpan * 0.62), L.envCenterY, L.finTipZ + 0.24 * S],
            0.026 * S,
            matBrass,
            { embed: 0.035 * S, parent: fuselagePivot }
        );
    }

    // Vertical Stabilizers (+Y dorsal, -Y ventral)
    for (const vSide of ['top', 'bot']) {
        const vsgn = vSide === 'top' ? 1 : -1;
        const vSpan = vSide === 'top' ? L.finSpan * 0.96 : L.finSpan * 0.72;
        const vPts = [
            [0, L.envCenterY + vsgn * (rTailRoot * 0.45), finMidZ + 0.08 * S],
            [0, L.envCenterY + vsgn * (rTailRoot * 0.65 + vSpan), L.finTipZ + 0.18 * S]
        ];
        const vFinGeo = makeLoftSurface(vPts, [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: finChordRoot },
            { t: 1, profile: 'airfoil', thickness: 0.06 * S, chord: finChordTip }
        ], { tubularSeg: 8, radialSeg: 10, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(markNamedPart(makeMesh(`tail_fin_v_${vSide}`, vFinGeo, matArmor)));
        vFinGeo.dispose();
    }

    // Articulated Dorsal Rudder Blade
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.envCenterY + rTailRoot * 0.55 + L.finSpan * 0.44, L.finTipZ - 0.02 * S], {
        role: 'rudder_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.finSpan * 0.86, 0.34 * S, 0.014 * S, 1, 2.6)), matStripe);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderPivot.add(rudderBlade);

    // Tail Navigation Beacon & Wingtip Position Lights
    const tailBeacon = makeMesh('tail_nav_beacon', makeRoundedBox(0.09 * S, 0.09 * S, 0.12 * S, 0.025 * S, 1, 2.5), matBeacon, false);
    tailBeacon.position.set(0, L.envCenterY, -L.envHalfL - 0.03 * S);
    fuselagePivot.add(tailBeacon);

    // 7. Hero Asymmetry: Port Radar Mast + Fuel Drum | Starboard Articulated Searchlight Turret + Boarding Hoist
    const mastZ = L.envHalfL * 0.30;
    const mastR = evalEnvRadius(0.30);
    const mastBase = [mastR * 0.42, L.envCenterY + mastR * 0.86, mastZ];
    const mastTop = [mastR * 0.52, L.envCenterY + mastR * 0.86 + 0.58 * S, mastZ];
    makeStrutBetween('port_radar_mast', mastBase, mastTop, [0.036 * S, 0.022 * S], matBrass, { embed: 0.04 * S, parent: fuselagePivot });
    const radarDish = makeMesh('port_radar_dish', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.06 * S, 0.02 * S, 1, 2.5)), matArmor);
    radarDish.position.set(mastTop[0], mastTop[1] + 0.04 * S, mastTop[2]);
    radarDish.rotation.y = 0.42;
    fuselagePivot.add(radarDish);

    const drumGeo = makeLatheProfile([[0, -0.26 * S], [0.11 * S, -0.24 * S], [0.11 * S, 0.24 * S], [0, 0.26 * S]], 12);
    drumGeo.rotateX(Math.PI * 0.5);
    const portDrum = makeMesh('port_aux_fuel_drum', drumGeo, matStripe);
    portDrum.position.set(L.gondolaW * 0.54, L.skidH + L.gondolaH * 0.36, gondolaBodyZ - 0.18 * S);
    fuselagePivot.add(portDrum);
    drumGeo.dispose();

    const spotlightPivot = markNamedPart(mountPivotAtLocal('spotlight_pivot', fuselagePivot, [-L.bridgeW * 0.44, L.skidH + 0.10 * S, bridgeFrontZ - 0.14 * S], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-60, 60] }
    }));
    const lampHousing = makeMesh('bow_searchlight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.20 * S, 0.03 * S, 1, 2.5)), matBrass);
    lampHousing.position.set(0, -0.05 * S, 0.06 * S);
    const lampLens = makeMesh('bow_searchlight_lens', makeRoundedBox(0.12 * S, 0.11 * S, 0.03 * S, 0.012 * S, 1, 2.6), matLight, false);
    lampLens.position.set(0, -0.05 * S, 0.165 * S);
    spotlightPivot.add(lampHousing, lampLens);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0, sillTopY + 0.12 * S, bridgeMidZ - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('pintle_mount', spotlightPivot, [0, -0.05 * S, 0.18 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'vfx_muzzle'] });

    addCollider({
        name: 'col_airship_envelope', type: 'box', parentNode: fuselagePivot,
        center: [0, L.envCenterY, 0], halfExtents: [L.rEnv, L.rEnv, L.envHalfL], layer: 'vehicle'
    });
    addCollider({
        name: 'col_airship_gondola', type: 'box', parentNode: fuselagePivot,
        center: [0, L.gondolaTopY * 0.5, L.gondolaZ], halfExtents: [L.gondolaW * 0.56, L.gondolaTopY * 0.5, L.gondolaLen * 0.52], layer: 'vehicle'
    });
    addCollider({
        name: 'col_airship_tail_fins', type: 'box', parentNode: fuselagePivot,
        center: [0, L.envCenterY, finMidZ], halfExtents: [L.rEnv * 0.6 + L.finSpan, L.rEnv * 0.6 + L.finSpan * 0.85, finChordRoot * 0.55], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.envLen.toFixed(4)),
            cabinClearance: Number(L.cabinClearance.toFixed(4))
        }
    });
}