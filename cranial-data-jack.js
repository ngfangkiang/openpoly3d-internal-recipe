// Asset: cranial_data_jack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Cyberpunk neural interface headband with hinged coaxial jack cover, flip-up HUD optic, and occipital relay.

export const meta = {
    id: 'cranial_data_jack',
    name: 'Cranial Data Jack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'hinged_port_cap', 'flip_neural_optic'],
    sceneTags: ['cyberpunk', 'scifi', 'wearable', 'headgear', 'neural_jack', 'cybernetic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_obsidian', options: ['cyber_obsidian', 'militech_titanium', 'street_neon'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        hasDataCable: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryAntenna: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Runner',
            values: { colorway: 'cyber_obsidian', fitClearance: 1.0, openAmount: 0.35, hasDataCable: true, hasTelemetryAntenna: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Minimal',
            values: { colorway: 'militech_titanium', fitClearance: 0.92, openAmount: 0.0, hasDataCable: false, hasTelemetryAntenna: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Street Neon Max',
            values: { colorway: 'street_neon', fitClearance: 1.15, openAmount: 0.85, hasDataCable: true, hasTelemetryAntenna: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Netrun Active',
            values: { colorway: 'cyber_obsidian', fitClearance: 1.05, openAmount: 0.65, hasDataCable: true, hasTelemetryAntenna: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Militech Recon',
            values: { colorway: 'militech_titanium', fitClearance: 1.0, openAmount: 0.0, hasDataCable: false, hasTelemetryAntenna: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cyber_tactical_visor', 'netrunner_data_deck', 'neural_link_cable_prop', 'cyberpunk_street_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_obsidian', 'militech_titanium', 'street_neon'], 'cyber_obsidian');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const hasDataCable = options.hasDataCable !== undefined ? Boolean(options.hasDataCable) : true;
    const hasTelemetryAntenna = options.hasTelemetryAntenna !== undefined ? Boolean(options.hasTelemetryAntenna) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasDataCable, hasTelemetryAntenna, nightMode, scale: S });

    const PALETTES = {
        cyber_obsidian: {
            chassis: '#3A414A',
            trim: '#252A30',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            cable: '#2E333B',
            glass: '#8FD3F4',
            core: '#00E5FF'
        },
        militech_titanium: {
            chassis: '#8A96A3',
            trim: '#353C44',
            metal: '#C7D2DC',
            brass: '#C9953E',
            cable: '#3F464F',
            glass: '#A6E3B8',
            core: '#FF9E2C'
        },
        street_neon: {
            chassis: '#2C2A3B',
            trim: '#1E1C28',
            metal: '#B6C2D4',
            brass: '#E2B44F',
            cable: '#3A314A',
            glass: '#F4A2D8',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_obsidian;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });
    const headH = 0.42 * S;
    const clrHat = evalWearableClearance('hat', { headH, fitClearance, buildWidth: roleProfile.hostBuildWidth });
    const clrFace = evalWearableClearance('face_wear', { headH, fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const innerRx = Math.max(0.165 * S * fitClearance, (clrHat.innerRx || 0.165 * S));
    const innerRz = Math.max(0.175 * S * fitClearance, (clrHat.innerRz || 0.175 * S));
    const crownTopY = Math.max(0.155 * S * fitClearance, (clrHat.crownClearY || 0.155 * S));
    const templeHalfW = Math.max(innerRx + 0.018 * S, (clrFace.templeHalfW || innerRx + 0.018 * S));

    const L = strictLayout({
        S,
        headH,
        innerRx,
        innerRz,
        crownTopY,
        templeHalfW,
        podY: -0.028 * S,
        podZ: -0.010 * S,
        podW: 0.056 * S,
        podH: 0.098 * S,
        podD: 0.128 * S,
        podX: templeHalfW + 0.022 * S,
        rPodW: 0.044 * S,
        rPodH: 0.084 * S,
        rPodD: 0.104 * S,
        rPodX: -(templeHalfW + 0.018 * S),
        occZ: -(innerRz + 0.028 * S),
        occY: -0.020 * S,
        occW: 0.125 * S,
        occH: 0.078 * S,
        occD: 0.042 * S,
        rJackOuter: 0.024 * S,
        rJackInner: 0.014 * S,
        rBolt: 0.0055 * S,
        rCore: 0.018 * S,
        visorZ: innerRz + 0.040 * S,
        visorY: -0.022 * S,
        lensW: 0.092 * S,
        lensH: 0.052 * S,
        openAngleCap: openAmount * 1.65,
        openAngleVisor: -openAmount * 1.15
    });

    const matChassis = makeMat('mat_jack_chassis', 'primary_surface', {
        color: pal.chassis,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'carbon_weave',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_jack_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_jack_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_jack_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matCable = makeMat('mat_jack_cable', 'cloth_accent', {
        color: pal.cable,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_jack_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_jack_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalDial = makeCanvasDecal('decal_telemetry_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#181D24';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, -Math.PI * 0.75, Math.PI * 0.45);
        ctx.stroke();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.76, cy + Math.sin(a) * rad * 0.76);
            ctx.stroke();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.16)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV', cx, cy - h * 0.04, w * 0.55);
        ctx.fillStyle = pal.core;
        ctx.font = `bold ${Math.round(w * 0.11)}px monospace`;
        ctx.fillText('SYNC', cx, cy + h * 0.14, w * 0.48);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.12,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const decalCrown = makeCanvasDecal('decal_crown_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2027';
        ctx.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.64);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = h * 0.06;
        ctx.strokeRect(w * 0.08, h * 0.22, w * 0.84, h * 0.56);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.30)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NEURO-LINK // 09', w * 0.5, h * 0.5, w * 0.76);
    }, {
        width: 256,
        height: 128,
        roughness: 0.30,
        metalness: 0.15,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_obsidian;
        if (matByName.mat_jack_chassis) matByName.mat_jack_chassis.color.set(p.chassis);
        if (matByName.mat_jack_trim) matByName.mat_jack_trim.color.set(p.trim);
        if (matByName.mat_jack_metal) matByName.mat_jack_metal.color.set(p.metal);
        if (matByName.mat_jack_brass) matByName.mat_jack_brass.color.set(p.brass);
        if (matByName.mat_jack_cable) matByName.mat_jack_cable.color.set(p.cable);
        if (matByName.mat_jack_glass) matByName.mat_jack_glass.color.set(p.glass);
        if (matByName.mat_jack_core) {
            matByName.mat_jack_core.color.set(p.core);
            setDayEmissive(matByName.mat_jack_core, p.core, 0.35);
            setNightEmissive(matByName.mat_jack_core, p.core, 1.55);
        }
    });

    // ---- 1. Cranial Crown Arch & Occipital Stabilizer Band ----
    const archPts = [];
    const archSamples = 17;
    for (let i = 0; i < archSamples; i++) {
        const t = i / (archSamples - 1);
        const ang = t * Math.PI; // 0 (+X) -> PI/2 (+Y) -> PI (-X)
        const x = Math.cos(ang) * (L.templeHalfW + 0.012 * S);
        const y = L.podY + Math.sin(ang) * (L.crownTopY - L.podY);
        const z = L.podZ - Math.sin(ang) * 0.018 * S;
        archPts.push([x, y, z]);
    }
    const crownBand = markNamedPart(makeMesh('cranial_crown_band', makeTaperedTube(archPts, [0.022 * S, 0.028 * S, 0.022 * S], 28, 10, {
        profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1]
    }), matChassis));
    animGroup.add(crownBand);

    const innerPadPts = archPts.map(([x, y, z], idx) => {
        const s = Math.sin((idx / (archSamples - 1)) * Math.PI);
        return [x * 0.955, y - s * 0.008 * S, z];
    });
    const crownPad = makeMesh('cranial_crown_cushion', makeTaperedTube(innerPadPts, [0.016 * S, 0.020 * S, 0.016 * S], 24, 8, {
        profile: 'strap', aspect: 0.38, normalHint: [0, 0, 1]
    }), matTrim);
    animGroup.add(crownPad);

    // Top-down dorsal spine ridge + serial badge
    const crownSpine = markNamedPart(makeMesh('cranial_crown_spine', makeRoundedBox(0.11 * S, 0.018 * S, 0.044 * S, 0.005 * S, 2, 2.4), matMetal));
    crownSpine.position.set(0, L.crownTopY + 0.006 * S, L.podZ - 0.018 * S);
    animGroup.add(crownSpine);
    mountSurfaceDecal('crown_serial_badge', crownSpine, decalCrown, [0.088 * S, 0.030 * S], {
        face: '+y', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const clampCollar = makeMesh(`crown_clamp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.020 * S, 0.024 * S, 0.052 * S, 0.005 * S, 2, 2.4), matBrass);
        clampCollar.position.set(sgn * 0.072 * S, L.crownTopY - 0.008 * S, L.podZ - 0.016 * S);
        clampCollar.rotation.z = -sgn * 0.34;
        animGroup.add(clampCollar);
    }

    // Occipital rear band curving behind skull (-Z)
    const occBandPts = [];
    const occSamples = 15;
    for (let i = 0; i < occSamples; i++) {
        const t = i / (occSamples - 1);
        const ang = t * Math.PI; // 0 (+X) -> PI/2 (-Z) -> PI (-X)
        const x = Math.cos(ang) * (L.templeHalfW + 0.010 * S);
        const z = L.podZ - Math.sin(ang) * (L.innerRz + 0.016 * S);
        const y = L.podY + Math.sin(ang) * (L.occY - L.podY);
        occBandPts.push([x, y, z]);
    }
    const occBand = markNamedPart(makeMesh('occipital_stabilizer_band', makeTaperedTube(occBandPts, [0.016 * S, 0.022 * S, 0.016 * S], 24, 8, {
        profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
    }), matTrim));
    animGroup.add(occBand);

    // Dual braided conduit cables hugging occipital band
    for (const yOff of [-0.012 * S, 0.012 * S]) {
        const conduitPts = occBandPts.map(([x, y, z]) => [x * 1.03, y + yOff, z - 0.008 * S]);
        const conduit = makeMesh(`occipital_conduit_${yOff > 0 ? 'top' : 'bot'}`, makeTaperedTube(conduitPts, 0.0052 * S, 20, 6), matCable);
        animGroup.add(conduit);
    }

    // ---- 2. Left Temple Hero Data Jack Pod (+X) ----
    const jackPodL = markNamedPart(makeMesh('temple_jack_pod_l', makeRoundedBox(L.podW, L.podH, L.podD, 0.014 * S, 2, 2.4), matChassis));
    jackPodL.position.set(L.podX, L.podY, L.podZ);
    animGroup.add(jackPodL);

    const jackPadL = makeMesh('temple_cushion_l', makeRoundedBox(0.016 * S, L.podH * 0.86, L.podD * 0.86, 0.006 * S, 2, 2.3), matTrim);
    jackPadL.position.set(L.podX - L.podW * 0.46, L.podY, L.podZ);
    animGroup.add(jackPadL);

    // Recessed port bay facing +X (uses upAxis: '+x' directly without manual rotation)
    const portBay = markNamedPart(makeMesh('jack_port_bay', makeRecessedPanel(0.018 * S, L.podH * 0.72, L.podD * 0.66, 0.009 * S, 0.011 * S, 0.003 * S, {
        upAxis: '+x'
    }), matMetal));
    portBay.position.set(L.podX + L.podW * 0.5 + 0.004 * S, L.podY, L.podZ);
    animGroup.add(portBay);

    // Coaxial lathe-turned neural data jack socket (+X axis)
    const jackCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rJackOuter, 0],
        [L.rJackOuter, 0.010 * S],
        [L.rJackOuter * 0.86, 0.018 * S],
        [L.rJackInner, 0.018 * S],
        [L.rJackInner, 0.006 * S],
        [0, 0.006 * S]
    ], 18);
    const jackCollar = markNamedPart(makeMesh('coaxial_jack_collar', jackCollarGeo, matBrass));
    jackCollar.position.set(L.podX + L.podW * 0.5 + 0.002 * S, L.podY, L.podZ + 0.010 * S);
    jackCollar.rotation.z = -Math.PI * 0.5;
    animGroup.add(jackCollar);

    // Secondary micro-sync jack socket behind primary coaxial jack
    const microJackGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.011 * S, 0.013 * S],
        [0.006 * S, 0.013 * S],
        [0.006 * S, 0.004 * S],
        [0, 0.004 * S]
    ], 14);
    const microJack = makeMesh('aux_sync_jack', microJackGeo, matBrass);
    microJack.position.set(L.podX + L.podW * 0.5 + 0.002 * S, L.podY - 0.010 * S, L.podZ - 0.024 * S);
    microJack.rotation.z = -Math.PI * 0.5;
    animGroup.add(microJack);

    // Glowing optical fiber core + ring inside primary coaxial jack
    const jackCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rJackInner * 0.72, 0],
        [L.rJackInner * 0.72, 0.009 * S],
        [0, 0.009 * S]
    ], 14);
    const jackCore = markNamedPart(makeMesh('jack_optical_core', jackCoreGeo, matCore, false));
    jackCore.position.set(L.podX + L.podW * 0.5 + 0.008 * S, L.podY, L.podZ + 0.010 * S);
    jackCore.rotation.z = -Math.PI * 0.5;
    animGroup.add(jackCore);

    // Chunky cooling heat-sink fins along upper-rear flank of left temple pod
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`jack_heatsink_fin_${i + 1}`, makeRoundedBox(0.012 * S, 0.008 * S, 0.036 * S, 0.002 * S, 1, 2.2), matMetal);
        fin.position.set(L.podX + 0.008 * S, L.podY + L.podH * 0.44 + i * 0.010 * S, L.podZ - 0.022 * S);
        animGroup.add(fin);
    }

    // 4 chunky hex retention bolts on left temple pod
    for (const [bIdx, [by, bz]] of [
        [L.podH * 0.34, L.podD * 0.38],
        [L.podH * 0.34, -L.podD * 0.38],
        [-L.podH * 0.34, L.podD * 0.38],
        [-L.podH * 0.34, -L.podD * 0.38]
    ].entries()) {
        const bolt = makeMesh(`jack_pod_bolt_${bIdx + 1}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.010 * S, 6), matBrass);
        bolt.position.set(L.podX + L.podW * 0.5 + 0.003 * S, L.podY + by, L.podZ + bz);
        bolt.rotation.z = -Math.PI * 0.5;
        animGroup.add(bolt);
    }

    // ---- 3. Hinged Armored Port Dust Cover (port_cap_pivot) ----
    const capHingeX = L.podX + L.podW * 0.5 + 0.018 * S;
    const capHingeY = L.podY + L.podH * 0.38;
    const capHingeZ = L.podZ;
    const portCapPivot = markNamedPart(mountPivotAtLocal('port_cap_pivot', animGroup, [capHingeX, capHingeY, capHingeZ], {
        role: 'hinge_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [0, 115] },
        defaultOpenRatio: openAmount
    }));
    const portCapOffset = makeOffsetGroup(portCapPivot, 'port_cap_offset', { rot: [0, 0, L.openAngleCap] });

    const hingeKnuckle = makeMesh('port_cap_knuckle', makeRoundedBox(0.014 * S, 0.014 * S, 0.056 * S, 0.004 * S, 2, 2.3), matBrass);
    portCapOffset.add(hingeKnuckle);

    const capPlate = markNamedPart(makeMesh('port_cap_armor_plate', makeRoundedBox(0.014 * S, L.podH * 0.78, L.podD * 0.72, 0.005 * S, 2, 2.4), matChassis));
    capPlate.position.set(0.004 * S, -L.podH * 0.38, 0);
    portCapOffset.add(capPlate);

    const capLatch = makeMesh('port_cap_latch', makeRoundedBox(0.012 * S, 0.016 * S, 0.028 * S, 0.003 * S, 2, 2.3), matMetal);
    capLatch.position.set(0.009 * S, -L.podH * 0.72, 0);
    portCapOffset.add(capLatch);

    const capLedStrip = makeMesh('port_cap_status_strip', makeRoundedBox(0.006 * S, 0.036 * S, 0.009 * S, 0.002 * S, 1, 2.2), matCore, false);
    capLedStrip.position.set(0.010 * S, -L.podH * 0.36, 0.026 * S);
    portCapOffset.add(capLedStrip);

    // ---- 4. Flip-Up Neural Optic / HUD Lens (visor_pivot) ----
    const visorPivotX = L.podX + 0.012 * S;
    const visorPivotY = L.podY + 0.010 * S;
    const visorPivotZ = L.podZ + L.podD * 0.44;
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [visorPivotX, visorPivotY, visorPivotZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [L.openAngleVisor, 0, 0] });

    const trunnionHub = makeMesh('visor_trunnion_hub', new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.018 * S, 12), matBrass);
    trunnionHub.rotation.z = -Math.PI * 0.5;
    visorOffset.add(trunnionHub);

    const armFwdZ = L.visorZ - visorPivotZ;
    const armInX = -(visorPivotX - 0.095 * S);
    const armPts = [
        [0, 0, 0],
        [0.008 * S, -0.004 * S, armFwdZ * 0.65],
        [armInX * 0.45, -0.006 * S, armFwdZ],
        [armInX, -0.006 * S, armFwdZ]
    ];
    const opticArm = markNamedPart(makeMesh('neural_optic_arm', makeTaperedTube(armPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S], 14, 8, {
        profile: 'rect', aspect: 0.72
    }), matMetal));
    visorOffset.add(opticArm);

    const lensCenterX = armInX - L.lensW * 0.44;
    const lensCenterY = -0.008 * S;
    const lensCenterZ = armFwdZ;
    const opticFrame = markNamedPart(makeMesh('neural_optic_bezel', makeRoundedBox(L.lensW + 0.014 * S, 0.012 * S, 0.016 * S, 0.003 * S, 2, 2.3), matChassis));
    opticFrame.position.set(lensCenterX, lensCenterY + L.lensH * 0.5 + 0.003 * S, lensCenterZ);
    visorOffset.add(opticFrame);

    const opticLens = markNamedPart(makeMesh('neural_optic_lens', makeRoundedBox(L.lensW, L.lensH, 0.007 * S, 0.002 * S, 2, 2.4), matGlass, false));
    opticLens.position.set(lensCenterX, lensCenterY, lensCenterZ);
    visorOffset.add(opticLens);

    const opticPip = makeMesh('neural_optic_emitter_pip', makeRoundedBox(0.014 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.2), matCore, false);
    opticPip.position.set(armInX - 0.004 * S, lensCenterY + L.lensH * 0.34, lensCenterZ + 0.005 * S);
    visorOffset.add(opticPip);

    // ---- 5. Right Temple Telemetry Counter-Pod (-X) ----
    const podR = markNamedPart(makeMesh('temple_telemetry_pod_r', makeRoundedBox(L.rPodW, L.rPodH, L.rPodD, 0.013 * S, 2, 2.4), matChassis));
    podR.position.set(L.rPodX, L.podY, L.podZ);
    animGroup.add(podR);

    const padR = makeMesh('temple_cushion_r', makeRoundedBox(0.014 * S, L.rPodH * 0.84, L.rPodD * 0.84, 0.005 * S, 2, 2.3), matTrim);
    padR.position.set(L.rPodX + L.rPodW * 0.46, L.podY, L.podZ);
    animGroup.add(padR);

    const dialBezelGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.032 * S, 0.010 * S],
        [0.028 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 18);
    const dialBezel = markNamedPart(makeMesh('telemetry_dial_bezel', dialBezelGeo, matMetal));
    dialBezel.position.set(L.rPodX - L.rPodW * 0.5 + 0.002 * S, L.podY, L.podZ);
    dialBezel.rotation.z = Math.PI * 0.5;
    animGroup.add(dialBezel);

    mountSurfaceDecal('telemetry_dial_face', dialBezel, decalDial, [0.050 * S, 0.050 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.003 * S, conformToSurface: 'auto'
    });

    // Asymmetric Right-Temple Dual-Band Telemetry Antenna (Structure Knob)
    if (hasTelemetryAntenna) {
        const antBase = markNamedPart(makeMesh('telemetry_antenna_base', makeRoundedBox(0.024 * S, 0.032 * S, 0.028 * S, 0.006 * S, 2, 2.3), matBrass));
        antBase.position.set(L.rPodX - 0.004 * S, L.podY + L.rPodH * 0.44, L.podZ - 0.024 * S);
        animGroup.add(antBase);

        const antMast = markNamedPart(makeMesh('telemetry_antenna_mast', makeTaperedTube([
            [L.rPodX - 0.004 * S, L.podY + L.rPodH * 0.50, L.podZ - 0.024 * S],
            [L.rPodX - 0.014 * S, L.podY + L.rPodH * 0.50 + 0.145 * S, L.podZ - 0.058 * S]
        ], [0.007 * S, 0.0032 * S], 10, 8), matMetal));
        animGroup.add(antMast);

        const antTip = makeMesh('telemetry_antenna_tip', new THREE.SphereGeometry(0.0065 * S, 10, 8), matCore, false);
        antTip.position.set(L.rPodX - 0.014 * S, L.podY + L.rPodH * 0.50 + 0.148 * S, L.podZ - 0.058 * S);
        animGroup.add(antTip);

        const antBoosterFin = makeMesh('telemetry_booster_fin', makeRoundedBox(0.008 * S, 0.044 * S, 0.022 * S, 0.002 * S, 2, 2.3), matChassis);
        antBoosterFin.position.set(L.rPodX - 0.009 * S, L.podY + L.rPodH * 0.50 + 0.048 * S, L.podZ - 0.036 * S);
        antBoosterFin.rotation.x = -0.22;
        animGroup.add(antBoosterFin);
    }

    // ---- 6. Occipital Neural Relay Hub & Energy Core (-Z Back-3/4 Polish) ----
    const occHub = markNamedPart(makeMesh('occipital_relay_hub', makeRoundedBox(L.occW, L.occH, L.occD, 0.012 * S, 2, 2.4), matChassis));
    occHub.position.set(0, L.occY, L.occZ);
    animGroup.add(occHub);

    const occArmorPlate = makeMesh('occipital_armor_plate', makeRoundedBox(L.occW * 0.84, L.occH * 0.72, 0.012 * S, 0.004 * S, 2, 2.3), matMetal);
    occArmorPlate.position.set(0, L.occY, L.occZ - L.occD * 0.5 - 0.002 * S);
    animGroup.add(occArmorPlate);

    for (const sgn of [-1, 1]) {
        const ventStrut = makeStrutBetween(
            `occipital_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.occW * 0.42, L.occY + 0.014 * S, L.occZ + 0.004 * S],
            [sgn * (L.templeHalfW * 0.76), L.podY + 0.008 * S, L.occZ + 0.042 * S],
            0.0055 * S,
            matBrass,
            { embed: 0.010 * S, parent: animGroup }
        );
        ventStrut.castShadow = true;
    }

    // Standard Energy Core Pivot on Occipital Relay Hub
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.occY, L.occZ - L.occD * 0.5 - 0.010 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = makeLatheProfile([
        [0, 0],
        [L.rCore + 0.006 * S, 0],
        [L.rCore + 0.006 * S, 0.008 * S],
        [L.rCore, 0.008 * S],
        [L.rCore, 0.003 * S],
        [0, 0.003 * S]
    ], 16);
    const coreRing = makeMesh('occipital_core_ring', coreRingGeo, matBrass);
    coreRing.rotation.x = -Math.PI * 0.5;
    const coreGem = makeMesh('occipital_sync_core', new THREE.OctahedronGeometry(L.rCore * 0.74, 0), matCore, false);
    coreGem.scale.set(1, 1, 0.55);
    coreGem.position.set(0, 0, -0.006 * S);
    corePivot.add(coreRing, coreGem);

    // ---- 7. Skinned Occipital Neural Data Cable Pigtail (Structure Knob) ----
    if (hasDataCable) {
        const cablePivot = markNamedPart(makeBonePivot('cable_pivot', animGroup, [0.026 * S, L.occY - L.occH * 0.44, L.occZ - 0.004 * S], {
            role: 'cable_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 45], z: [-30, 30] }
        }));
        const strainRelief = makeMesh('cable_strain_relief', new THREE.CylinderGeometry(0.011 * S, 0.008 * S, 0.020 * S, 10), matBrass);
        strainRelief.position.set(0, -0.006 * S, 0);
        cablePivot.add(strainRelief);

        const cablePts = [
            [0, 0.008 * S, 0],
            [0.010 * S, -0.055 * S, -0.018 * S],
            [0.022 * S, -0.125 * S, -0.032 * S],
            [0.016 * S, -0.195 * S, -0.024 * S]
        ];
        const cableRig = makeSkinnedTube('neural_pigtail_cable', cablePts, [0.0082 * S, 0.0074 * S, 0.0070 * S, 0.0068 * S], matCable, {
            boneCount: 3,
            bonePrefix: 'cable',
            parent: cablePivot,
            pinRoot: true,
            tubularSeg: 18,
            radialSeg: 8
        });

        const plugGeo = makeLatheProfile([
            [0, 0],
            [0.010 * S, 0],
            [0.010 * S, -0.024 * S],
            [0.006 * S, -0.028 * S],
            [0.005 * S, -0.044 * S],
            [0, -0.046 * S]
        ], 12);
        const plugMesh = markNamedPart(makeMesh('neural_pigtail_plug', plugGeo, matBrass));
        plugMesh.position.set(cableRig.tipLocalPos[0], cableRig.tipLocalPos[1], cableRig.tipLocalPos[2]);
        cableRig.tipBone.add(plugMesh);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addSocket('jack_port', animGroup, [L.podX + L.podW * 0.5 + 0.018 * S, L.podY, L.podZ + 0.010 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port', 'vfx_status']
    });

    addCollider({
        name: 'col_crown_arch',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.crownTopY + L.podY) * 0.5 + 0.03 * S, L.podZ - 0.012 * S],
        halfExtents: [L.templeHalfW + 0.02 * S, (L.crownTopY - L.podY) * 0.5 + 0.02 * S, 0.055 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.podX + 0.008 * S, L.podY, L.podZ],
        halfExtents: [L.podW * 0.65, L.podH * 0.55, L.podD * 0.55],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_r',
        type: 'box',
        parentNode: animGroup,
        center: [L.rPodX, L.podY, L.podZ],
        halfExtents: [L.rPodW * 0.60, L.rPodH * 0.55, L.rPodD * 0.55],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}