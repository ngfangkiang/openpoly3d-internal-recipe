// Asset: stalk_compound_eyes | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated crustacean/mantis stalk compound eyes headband with faceted ommatidia domes and optional sensory feelers.
// Archetype: wearable_accessory (#5) | RigClass: hinge_mechanism | Pivot: attach-point (locked)

export const meta = {
    id: 'stalk_compound_eyes',
    name: 'Stalk Compound Eyes',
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
    affordances: ['equippable_head', 'articulated_eyestalks', 'compound_optics'],
    sceneTags: ['headband', 'wearable', 'eyestalks', 'compound_eyes', 'crustacean', 'insect', 'alien', 'hat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reef_mantis', options: ['reef_mantis', 'amber_scarab', 'cyber_crawler'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        stalkLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        openAmount: { type: 'number', group: 'state', default: 0.3, min: 0.0, max: 1.0, step: 0.2 },
        hasSensoryFeelers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Reef Mantis Alert',
            values: { colorway: 'reef_mantis', fitClearance: 1.0, stalkLength: 1.0, openAmount: 0.3, hasSensoryFeelers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tucked',
            values: { colorway: 'reef_mantis', fitClearance: 0.95, stalkLength: 0.75, openAmount: 0.0, hasSensoryFeelers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Amber Scarab',
            values: { colorway: 'amber_scarab', fitClearance: 1.15, stalkLength: 1.35, openAmount: 0.6, hasSensoryFeelers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Cyber Optics',
            values: { colorway: 'cyber_crawler', fitClearance: 1.05, stalkLength: 1.15, openAmount: 0.5, hasSensoryFeelers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Scan Stalks',
            values: { colorway: 'amber_scarab', fitClearance: 1.0, stalkLength: 1.2, openAmount: 0.8, hasSensoryFeelers: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mantis_antennae_crown', 'chitin_mandible_mask', 'scarab_elytra_wings', 'crab_pincer_gauntlets'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reef_mantis', 'amber_scarab', 'cyber_crawler'], 'reef_mantis');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const stalkLength = clamp(options.stalkLength, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
    const hasSensoryFeelers = options.hasSensoryFeelers !== undefined ? Boolean(options.hasSensoryFeelers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, stalkLength, openAmount, hasSensoryFeelers, nightMode, scale: S });

    const PALETTES = {
        reef_mantis: {
            primary: '#2E9E8C',
            trim: '#C93B4B',
            cushion: '#5A3A22',
            hardware: '#D4A24C',
            ommatidia: '#1B3A4B',
            glass: '#8FD3F4',
            core: '#00E5FF'
        },
        amber_scarab: {
            primary: '#C67B2F',
            trim: '#5C2C22',
            cushion: '#6E4726',
            hardware: '#D4A24C',
            ommatidia: '#3B1F18',
            glass: '#FFE0A3',
            core: '#FF9E2C'
        },
        cyber_crawler: {
            primary: '#3A414A',
            trim: '#2F6FD6',
            cushion: '#2E333B',
            hardware: '#B8C4D0',
            ommatidia: '#1E1B3A',
            glass: '#8FD3F4',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reef_mantis;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        innerRx: Math.max(0.215, clr.innerRx || 0.22) * S,
        innerRz: Math.max(0.205, clr.innerRz || 0.21) * S,
        crownY: Math.max(0.115, (clr.crownClearY || 0.12)) * S,
        bandThick: 0.022 * S,
        bandHalfW: 0.028 * S,
        turretX: Math.max(0.215, clr.innerRx || 0.22) * 0.46 * S,
        turretY: Math.max(0.115, (clr.crownClearY || 0.12)) * 0.94 * S,
        turretZ: 0.048 * S,
        rTurret: 0.036 * S,
        stalkLen: 0.195 * S * stalkLength,
        rStalkBase: 0.024 * S,
        rStalkTip: 0.017 * S,
        rEye: 0.062 * S,
        rCornea: 0.0655 * S,
        rOcellus: 0.020 * S,
        feelerLen: 0.165 * S * stalkLength,
        splayDeg: 8 + openAmount * 26,
        pitchDeg: -6 + openAmount * 14
    });

    const matPrimary = makeMat('mat_chitin_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.42,
        metalness: 0.08,
        microKind: 'scales',
        normalScale: 0.45,
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_chitin_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.06,
        microKind: 'horn_bone',
        normalScale: 0.35
    });
    const matCushion = makeMat('mat_band_cushion', 'cloth_accent', {
        color: pal.cushion,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather',
        normalScale: 0.5
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matOmmatidia = makeMat('mat_ommatidia_globe', 'organic_skin', {
        color: pal.ommatidia,
        roughness: 0.14,
        metalness: 0.42,
        hdrMetalness: 0.65,
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.08,
        aoMode: 'cool'
    });
    const matCornea = makeMat('mat_cornea_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.10,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_optic_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matOmmatidiaDecal = makeCanvasDecal('mat_ommatidia_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;

        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.1, cx, cy, rMax);
        grad.addColorStop(0.0, 'rgba(10, 18, 28, 0.85)');
        grad.addColorStop(0.55, 'rgba(20, 48, 62, 0.45)');
        grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        const hexR = w * 0.055;
        const dx = hexR * 1.732;
        const dy = hexR * 1.5;
        ctx.strokeStyle = 'rgba(220, 250, 255, 0.42)';
        ctx.lineWidth = 2.0;
        for (let row = -5; row <= 5; row++) {
            for (let col = -5; col <= 5; col++) {
                const hx = cx + col * dx + (row % 2 === 0 ? 0 : dx * 0.5);
                const hy = cy + row * dy;
                if (Math.hypot(hx - cx, hy - cy) > rMax * 0.88) continue;
                ctx.beginPath();
                for (let k = 0; k < 6; k++) {
                    const a = (Math.PI / 3) * k + Math.PI / 6;
                    const px = hx + Math.cos(a) * hexR * 0.88;
                    const py = hy + Math.sin(a) * hexR * 0.88;
                    if (k === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.stroke();
            }
        }

        ctx.fillStyle = 'rgba(8, 12, 18, 0.88)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rMax * 0.52, rMax * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3.0;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rMax * 0.56, rMax * 0.18, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.beginPath();
        ctx.arc(cx - rMax * 0.24, cy - rMax * 0.26, rMax * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + rMax * 0.18, cy + rMax * 0.22, rMax * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.1 : 0.16,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.16,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.1,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reef_mantis;
        if (matByName.mat_chitin_primary) matByName.mat_chitin_primary.color.set(p.primary);
        if (matByName.mat_chitin_trim) matByName.mat_chitin_trim.color.set(p.trim);
        if (matByName.mat_band_cushion) matByName.mat_band_cushion.color.set(p.cushion);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_ommatidia_globe) matByName.mat_ommatidia_globe.color.set(p.ommatidia);
        if (matByName.mat_cornea_glass) matByName.mat_cornea_glass.color.set(p.glass);
        if (matByName.mat_optic_core) {
            matByName.mat_optic_core.color.set(p.core);
            setDayEmissive(matByName.mat_optic_core, p.core, 0.28);
            setNightEmissive(matByName.mat_optic_core, p.core, 1.45);
        }
        if (matByName.mat_ommatidia_decal) {
            setDayEmissive(matByName.mat_ommatidia_decal, p.core, 0.16);
            setNightEmissive(matByName.mat_ommatidia_decal, p.core, 1.1);
        }
    });

    // 1. Primary Sculpted Cranial Headband Arch (clears innerRx/innerRz with zero skull clipping)
    const archPts = [];
    const archRadii = [];
    const archSteps = 16;
    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const ang = (u - 0.5) * Math.PI * 1.16;
        const ax = Math.sin(ang) * (L.innerRx + L.bandThick * 0.72);
        const ay = Math.cos(ang) * L.crownY - 0.015 * S;
        const az = 0.048 * S * Math.cos(ang * 0.9);
        archPts.push([ax, ay, az]);
        const crownBoost = 1.0 + 0.35 * Math.cos(ang);
        archRadii.push(L.bandThick * 0.75 * crownBoost);
    }
    const headbandArch = markNamedPart(makeMesh(
        'headband_chitin_arch',
        makeTaperedTube(archPts, archRadii, 28, 10, { profile: 'd_trim', aspect: 1.55, normalHint: [0, 0, 1] }),
        matPrimary
    ));
    animGroup.add(headbandArch);

    // Rear Occipital Stabilizer Arc (back_34 & top_down silhouette detail)
    const rearPts = [];
    const rearRadii = [];
    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const ang = -Math.PI * 0.44 + u * Math.PI * 0.88;
        const rx = Math.sin(ang) * (L.innerRx + L.bandThick * 0.65);
        const rz = -Math.cos(ang) * (L.innerRz + L.bandThick * 0.55);
        const ry = 0.012 * S - 0.025 * S * Math.cos(ang);
        rearPts.push([rx, ry, rz]);
        rearRadii.push(0.014 * S * (1.0 + 0.25 * Math.cos(ang)));
    }
    const rearStabilizer = markNamedPart(makeMesh(
        'headband_rear_stabilizer',
        makeTaperedTube(rearPts, rearRadii, 22, 8, { profile: 'strap', aspect: 1.7, normalHint: [0, 1, 0] }),
        matTrim
    ));
    animGroup.add(rearStabilizer);

    // Asymmetric Rear Brass Buckle Clasp (hero asymmetry on back_34)
    const claspGroup = makeMesh('rear_clasp_buckle', makeRoundedBox(0.056 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.4), matHardware);
    claspGroup.position.set(L.innerRx * 0.42, -0.008 * S, -(L.innerRz + L.bandThick * 0.52) * 0.90);
    claspGroup.rotation.set(0, -0.44, 0.08);
    animGroup.add(claspGroup);

    for (const px of [-0.016 * S, 0.016 * S]) {
        const rivet = makeMesh(px > 0 ? 'rear_clasp_pin_l' : 'rear_clasp_pin_r', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.026 * S, 8), matHardware);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(px, 0, 0);
        claspGroup.add(rivet);
    }

    // Left & Right Cushioned Temple Pads
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pad = makeMesh(`temple_cushion_${side}`, makeRoundedBox(0.026 * S, 0.068 * S, 0.072 * S, 0.010 * S, 2, 2.5), matCushion);
        pad.position.set(sgn * (L.innerRx + 0.013 * S), -0.024 * S, 0.004 * S);
        pad.rotation.z = -sgn * 0.14;
        animGroup.add(pad);

        const templeCap = makeMesh(`temple_armor_cap_${side}`, makeRoundedBox(0.016 * S, 0.052 * S, 0.058 * S, 0.007 * S, 2, 2.4), matTrim);
        templeCap.position.set(sgn * (L.innerRx + 0.026 * S), -0.022 * S, 0.006 * S);
        templeCap.rotation.z = -sgn * 0.14;
        animGroup.add(templeCap);
    }

    // Frontal Carapace Brow Bridge & Central Dorsal Ocellus (core_pivot)
    const browBridge = markNamedPart(makeMesh(
        'brow_carapace_bridge',
        makeRoundedBox(L.turretX * 2.15, 0.044 * S, 0.062 * S, 0.014 * S, 2, 2.4, 0.88),
        matTrim
    ));
    browBridge.position.set(0, L.crownY * 0.88, L.turretZ + 0.018 * S);
    browBridge.rotation.x = 0.22;
    animGroup.add(browBridge);

    const ocellusBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rOcellus * 1.38, 0],
        [L.rOcellus * 1.44, 0.008 * S],
        [L.rOcellus * 1.18, 0.016 * S],
        [0, 0.014 * S]
    ], 14);
    const ocellusBezel = makeMesh('brow_ocellus_bezel', ocellusBezelGeo, matHardware);
    ocellusBezel.position.set(0, L.crownY * 0.89, L.turretZ + 0.046 * S);
    ocellusBezel.rotation.x = Math.PI * 0.5 + 0.22;
    animGroup.add(ocellusBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY * 0.89, L.turretZ + 0.056 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ocellusGem = makeMesh('brow_ocellus_gem', makeFaceted(new THREE.OctahedronGeometry(L.rOcellus, 1)), matCore, false);
    ocellusGem.scale.set(1.0, 1.0, 0.65);
    corePivot.add(ocellusGem);

    // 2. Articulated Left & Right Eyestalks + Compound Eye Bulbs
    const turretSocketGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rTurret * 1.05, -0.018 * S],
        [L.rTurret * 1.18, 0.004 * S],
        [L.rTurret * 1.08, 0.022 * S],
        [L.rTurret * 0.82, 0.032 * S],
        [0, 0.030 * S]
    ], 14);

    const stalkRingGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rStalkBase * 1.14, -0.007 * S],
        [L.rStalkBase * 1.24, 0],
        [L.rStalkBase * 1.14, 0.007 * S],
        [0, 0.008 * S]
    ], 12);

    const eyecupGeo = makeLatheProfile([
        [0, -L.rEye * 0.98],
        [L.rEye * 0.55, -L.rEye * 0.94],
        [L.rEye * 0.96, -L.rEye * 0.62],
        [L.rEye * 1.12, -L.rEye * 0.14],
        [L.rEye * 1.08, L.rEye * 0.12],
        [L.rEye * 0.96, L.rEye * 0.08],
        [L.rEye * 0.84, -L.rEye * 0.45],
        [0, -L.rEye * 0.72]
    ], 18);

    const splayRad = (L.splayDeg * Math.PI) / 180;
    const pitchRad = (L.pitchDeg * Math.PI) / 180;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const basePos = [sgn * L.turretX, L.turretY, L.turretZ];

        // Stationary Sculpted Turret Socket Embedded in Headband
        const turretSocket = markNamedPart(makeMesh(`stalk_turret_socket_${side}`, turretSocketGeo, matTrim));
        turretSocket.position.set(basePos[0], basePos[1], basePos[2]);
        turretSocket.rotation.set(0.14, 0, -sgn * 0.24);
        animGroup.add(turretSocket);

        for (const rAng of [-0.7, 0.7]) {
            const tRivet = makeMesh(
                `turret_rivet_${side}_${rAng > 0 ? 'f' : 'b'}`,
                new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.012 * S, 8),
                matHardware
            );
            tRivet.position.set(Math.cos(rAng) * L.rTurret * 1.10, 0.012 * S, Math.sin(rAng) * L.rTurret * 1.10);
            tRivet.rotation.z = -Math.cos(rAng) * 0.5;
            turretSocket.add(tRivet);
        }

        // Zeroed Stalk Base Pivot (splay/pitch preview sunk into makeOffsetGroup)
        const stalkPivot = markNamedPart(mountPivotAtLocal(`stalk_${side}_pivot`, animGroup, basePos, {
            role: 'eyestalk_base',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: side === 'l' ? [-25, 40] : [-40, 25] }
        }));

        const stalkOffset = makeOffsetGroup(stalkPivot, `stalk_${side}_offset`, {
            rot: [pitchRad, 0, -sgn * splayRad]
        });

        // Organic Curved Eyestalk Shaft
        const stalkEnd = [sgn * 0.042 * S * stalkLength, L.stalkLen, 0.036 * S * stalkLength];
        const stalkPts = [
            [0, -0.012 * S, 0],
            [sgn * 0.014 * S * stalkLength, L.stalkLen * 0.34, 0.008 * S * stalkLength],
            [sgn * 0.030 * S * stalkLength, L.stalkLen * 0.68, 0.024 * S * stalkLength],
            stalkEnd
        ];
        const stalkShaft = markNamedPart(makeMesh(
            `stalk_shaft_${side}`,
            makeTaperedTube(stalkPts, [L.rStalkBase, L.rStalkBase * 0.90, L.rStalkTip * 1.04, L.rStalkTip], 16, 10),
            matPrimary
        ));
        stalkOffset.add(stalkShaft);

        // Chitin Segmentation Rings along Stalk
        const ringFracs = [0.26, 0.52, 0.78];
        for (const [rIdx, frac] of ringFracs.entries()) {
            const rx = stalkEnd[0] * frac * 0.92;
            const ry = stalkEnd[1] * frac;
            const rz = stalkEnd[2] * frac * 0.92;
            const ringScale = 1.0 - frac * 0.24;
            const segRing = makeMesh(`stalk_ring_${rIdx + 1}_${side}`, stalkRingGeo, rIdx === 1 ? matHardware : matTrim);
            segRing.position.set(rx, ry, rz);
            segRing.scale.set(ringScale, ringScale, ringScale);
            segRing.rotation.set(0.16, 0, -sgn * 0.20 + (rand() - 0.5) * 0.05);
            stalkOffset.add(segRing);
        }

        // Upper Eyestalk Ball-Joint Pivot (360-feel scanning)
        const eyePivot = markNamedPart(mountPivotAtLocal(`eye_bulb_${side}_pivot`, stalkOffset, stalkEnd, {
            role: 'eye_bulb_gimbal',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-40, 40], y: [-55, 55] }
        }));

        const eyeOffset = makeOffsetGroup(eyePivot, `eye_bulb_${side}_offset`, {
            rot: [-pitchRad * 0.45, sgn * 0.14, sgn * splayRad * 0.35]
        });

        // Rear Protective Armored Eyecup Cowl (rich back_34 & top_down silhouette)
        const eyecup = markNamedPart(makeMesh(`eye_cup_cowl_${side}`, eyecupGeo, matTrim));
        eyecup.position.set(0, 0.008 * S, 0.008 * S);
        eyecup.rotation.x = Math.PI * 0.5 - 0.12;
        eyeOffset.add(eyecup);

        // Dorsal Eyecup Brass Crest Pin
        const cupCrest = makeMesh(`eye_cup_crest_${side}`, makeRoundedBox(0.022 * S, 0.016 * S, 0.046 * S, 0.005 * S, 2, 2.4), matHardware);
        cupCrest.position.set(0, L.rEye * 0.96, -0.012 * S);
        cupCrest.rotation.x = -0.18;
        eyeOffset.add(cupCrest);

        // Faceted Compound Eye Ommatidia Globe (makeFaceted BEFORE bakeConvexEdgeHighlight)
        const rawEyeGeo = new THREE.IcosahedronGeometry(L.rEye, 2);
        rawEyeGeo.scale(1.06, 0.96, 1.08);
        const facetedEyeGeo = bakeConvexEdgeHighlight(makeFaceted(rawEyeGeo), 0.18, 0.25);
        const eyeBulb = markNamedPart(makeMesh(`compound_eye_bulb_${side}`, facetedEyeGeo, matOmmatidia));
        eyeBulb.position.set(0, 0.010 * S, 0.014 * S);
        eyeOffset.add(eyeBulb);

        // Equatorial Bioluminescent Pseudopupil Optic Ring (localized <= 10% emissive accent)
        const opticBandGeo = makeLatheProfile([
            [0, -0.006 * S],
            [L.rEye * 1.09, -0.006 * S],
            [L.rEye * 1.11, 0],
            [L.rEye * 1.09, 0.006 * S],
            [0, 0.006 * S]
        ], 20);
        const opticBand = makeMesh(`eye_optic_band_${side}`, opticBandGeo, matCore, false);
        opticBand.position.set(0, 0.010 * S, 0.014 * S);
        opticBand.scale.set(1.0, 1.0, 1.02);
        eyeOffset.add(opticBand);

        // Glossy Protective Cornea Dome (FrontSide, depthWrite: false)
        const corneaGeo = new THREE.SphereGeometry(L.rCornea, 20, 16);
        corneaGeo.scale(1.06, 0.96, 1.08);
        const corneaMesh = makeMesh(`eye_cornea_dome_${side}`, corneaGeo, matCornea, false);
        corneaMesh.position.set(0, 0.010 * S, 0.014 * S);
        eyeOffset.add(corneaMesh);

        // Front Hexagonal Ommatidia & Pseudopupil Decal
        mountSurfaceDecal(`eye_ommatidia_decal_${side}`, eyeBulb, matOmmatidiaDecal, [L.rEye * 1.28, L.rEye * 1.28], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: eyeOffset
        });

        // Dynamic OBB Collider per Eyestalk
        addCollider({
            name: `col_eyestalk_${side}`,
            type: 'box',
            parentNode: stalkPivot,
            center: [sgn * 0.03 * S * stalkLength, L.stalkLen * 0.58, 0.025 * S * stalkLength],
            halfExtents: [L.rEye * 1.15, (L.stalkLen * 0.5 + L.rEye) * 0.95, L.rEye * 1.15],
            layer: 'equipment'
        });
    }

    // 3. Optional Sensory Feelers & Brow Crest Fins (Structure Knob: hasSensoryFeelers)
    if (hasSensoryFeelers) {
        const crestFinPts = [
            [0, 0],
            [0.052 * S, 0.008 * S],
            [0.068 * S, 0.036 * S],
            [0.022 * S, 0.044 * S],
            [0, 0.024 * S]
        ];
        const crestFinGeo = makeBeveledExtrude(crestFinPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;

            // Brow Crest Fin
            const fin = makeMesh(`brow_crest_fin_${side}`, crestFinGeo, matPrimary);
            fin.position.set(sgn * (L.turretX * 0.72), L.crownY * 0.90, L.turretZ + 0.028 * S);
            fin.rotation.set(0.18, sgn * 0.32, sgn > 0 ? 0.18 : Math.PI - 0.18);
            animGroup.add(fin);

            // Articulated Sensory Feeler Pivot
            const feelerPivot = markNamedPart(mountPivotAtLocal(
                `feeler_${side}_pivot`,
                animGroup,
                [sgn * 0.048 * S, L.crownY * 0.92, L.turretZ + 0.044 * S],
                {
                    role: 'sensory_feeler',
                    kind: 'rigid_pivot',
                    order: 'YXZ',
                    axes: ['x', 'z'],
                    limitsDeg: { x: [-30, 45], z: side === 'l' ? [-25, 30] : [-30, 25] }
                }
            ));

            const feelerOffset = makeOffsetGroup(feelerPivot, `feeler_${side}_offset`, {
                rot: [0.12, 0, -sgn * (0.15 + openAmount * 0.22)]
            });

            const fTip = [sgn * 0.075 * S * stalkLength, L.feelerLen * 0.68, L.feelerLen * 0.72];
            const feelerPts = [
                [0, -0.008 * S, -0.008 * S],
                [sgn * 0.022 * S * stalkLength, L.feelerLen * 0.32, L.feelerLen * 0.28],
                [sgn * 0.056 * S * stalkLength, L.feelerLen * 0.58, L.feelerLen * 0.54],
                fTip
            ];
            const feelerWhip = makeMesh(
                `sensory_feeler_${side}`,
                makeTaperedTube(feelerPts, [0.009 * S, 0.007 * S, 0.005 * S, 0.0035 * S], 14, 8),
                matTrim
            );
            feelerOffset.add(feelerWhip);

            const feelerBulb = makeMesh(
                `sensory_feeler_tip_${side}`,
                makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 1)),
                matCore,
                false
            );
            feelerBulb.position.set(fTip[0], fTip[1], fTip[2]);
            feelerOffset.add(feelerBulb);
        }
    }

    // 4. Mandatory Headgear Socket & Primary Headband Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_headband_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crownY * 0.42, 0.01 * S],
        halfExtents: [L.innerRx + 0.032 * S, L.crownY * 0.56, L.innerRz + 0.040 * S],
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