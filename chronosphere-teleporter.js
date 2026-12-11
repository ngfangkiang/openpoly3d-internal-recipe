// Asset: chronosphere_teleporter | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Multi-axis gyroscopic chronosphere teleporter with containment pylons, energy core, and telemetry console.

export const meta = {
    id: 'chronosphere_teleporter',
    name: 'Chronosphere Teleporter',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'teleporter_pad', 'pipe_ports', 'energy_core'],
    sceneTags: ['chronosphere', 'teleporter', 'portal', 'scifi', 'space', 'machinery', 'energy_core'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'chrono_cobalt',
            options: ['chrono_cobalt', 'brass_aether', 'obsidian_void']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Chrono Cobalt Array',
            values: {
                colorway: 'chrono_cobalt',
                accentColor: '',
                pylonCount: 4,
                hasControlConsole: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Tri-Pylon Pad',
            values: {
                colorway: 'obsidian_void',
                accentColor: '',
                pylonCount: 3,
                hasControlConsole: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Aether Chronosphere',
            values: {
                colorway: 'brass_aether',
                accentColor: '',
                pylonCount: 4,
                hasControlConsole: true,
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Night Temporal Surge',
            values: {
                colorway: 'chrono_cobalt',
                accentColor: '#00E5FF',
                pylonCount: 4,
                hasControlConsole: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Tri-Coil Aether Rig',
            values: {
                colorway: 'brass_aether',
                accentColor: '#FF3B6B',
                pylonCount: 3,
                hasControlConsole: true,
                nightMode: false,
                scale: 0.95
            }
        }
    },
    relatedAssets: [
        'quantum_flux_capacitor',
        'orbital_radar_array',
        'plasma_coolant_manifold',
        'antimatter_containment_pod'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chrono_cobalt', 'brass_aether', 'obsidian_void'], 'chrono_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 4, 4);
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasControlConsole, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        chrono_cobalt: {
            housing: '#2F4D7A',
            trim: '#353C48',
            metal: '#C4D0DC',
            brass: '#D4A24C',
            base: '#282D36',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        brass_aether: {
            housing: '#3E4754',
            trim: '#2B3038',
            metal: '#D4A24C',
            brass: '#E0B96B',
            base: '#2D2926',
            glass: '#A8E6CF',
            glow: '#FF9E2C'
        },
        obsidian_void: {
            housing: '#2B313D',
            trim: '#1E222B',
            metal: '#9AA7B8',
            brass: '#B88940',
            base: '#20242C',
            glass: '#B8A4F8',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.chrono_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        hasControlConsole,
        rBase: 1.18 * S,
        baseH: 0.16 * S,
        rDeck: 0.96 * S,
        deckY: 0.28 * S,
        rPad: 0.56 * S,
        padY: 0.34 * S,
        coreY: 1.16 * S,
        rRingOuter: 0.62 * S,
        rRingInner: 0.44 * S,
        rCore: 0.20 * S,
        rPylon: 0.92 * S,
        pylonTopY: 1.66 * S,
        rearZ: -0.96 * S,
        portY: 0.48 * S
    });

    const matBase = makeMat('mat_chrono_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matHousing = makeMat('mat_chrono_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_chrono_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.52,
        metalness: 0.40,
        hdrMetalness: 0.72,
        microKind: 'rubber'
    });
    const matHardware = makeMat('mat_chrono_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRingOuter = makeMat('mat_chrono_ring_outer', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRingInner = makeMat('mat_chrono_ring_inner', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_chrono_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide,
        aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_chrono_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true,
        aoAxis: 'uniform'
    });

    const matPadDial = makeCanvasDecal('mat_chrono_pad_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? w * 0.31 : w * 0.36;
            const r1 = w * 0.42;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHRONO-01', cx, cy + 12, w * 0.52);
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_chrono_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLUX', cx, cy + h * 0.26, w * 0.55);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matConsoleHud = makeCanvasDecal('mat_chrono_console_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1420';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PHASE LOCK: 99.8%', 36, 74, w - 72);
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('VECTOR: +04.22 / -11.80', 36, 118, w - 72);
        ctx2d.beginPath();
        for (let i = 0; i <= 28; i++) {
            const x = 36 + (i / 28) * (w - 72);
            const y = h * 0.62 + Math.sin(i * 0.65) * 44;
            if (i === 0) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.lineWidth = 7;
        ctx2d.strokeStyle = glowHex;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(36, h - 78, w * 0.58, 28);
    }, {
        width: 512,
        height: 384,
        transparent: false,
        roughness: 0.16,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chrono_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chrono_base) matByName.mat_chrono_base.color.set(p.base);
        if (matByName.mat_chrono_housing) matByName.mat_chrono_housing.color.set(p.housing);
        if (matByName.mat_chrono_trim) matByName.mat_chrono_trim.color.set(p.trim);
        if (matByName.mat_chrono_hardware) matByName.mat_chrono_hardware.color.set(p.brass);
        if (matByName.mat_chrono_ring_outer) matByName.mat_chrono_ring_outer.color.set(p.metal);
        if (matByName.mat_chrono_ring_inner) matByName.mat_chrono_ring_inner.color.set(p.brass);
        if (matByName.mat_chrono_glass) matByName.mat_chrono_glass.color.set(p.glass);
        if (matByName.mat_chrono_emissive) {
            matByName.mat_chrono_emissive.color.set(g);
            setDayEmissive(matByName.mat_chrono_emissive, g, 0.35);
            setNightEmissive(matByName.mat_chrono_emissive, g, 1.60);
        }
        if (matByName.mat_chrono_pad_dial) {
            setDayEmissive(matByName.mat_chrono_pad_dial, g, 0.30);
            setNightEmissive(matByName.mat_chrono_pad_dial, g, 1.35);
        }
        if (matByName.mat_chrono_gauge) {
            setDayEmissive(matByName.mat_chrono_gauge, g, 0.25);
            setNightEmissive(matByName.mat_chrono_gauge, g, 1.25);
        }
        if (matByName.mat_chrono_console_hud) {
            setDayEmissive(matByName.mat_chrono_console_hud, g, 0.35);
            setNightEmissive(matByName.mat_chrono_console_hud, g, 1.30);
        }
    });

    // 1. Primary Tiered Base Plinth, Deck & Center Pad
    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.72],
        [L.rBase * 0.94, L.baseH],
        [0, L.baseH]
    ], 8));
    const basePlinth = markNamedPart(makeMesh('chrono_base_plinth', basePlinthGeo, matBase));
    basePlinth.rotation.y = Math.PI / 8;
    animGroup.add(basePlinth);

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.01 * S],
        [L.rDeck, L.baseH - 0.01 * S],
        [L.rDeck, L.deckY - 0.02 * S],
        [L.rDeck * 0.95, L.deckY],
        [0, L.deckY]
    ], lodSeg(16, 12)));
    const deckMesh = markNamedPart(makeMesh('chrono_upper_deck', deckGeo, matHousing));
    animGroup.add(deckMesh);

    const padGeo = makeLatheProfile([
        [0, L.deckY - 0.01 * S],
        [L.rPad, L.deckY - 0.01 * S],
        [L.rPad, L.padY - 0.012 * S],
        [L.rPad * 0.94, L.padY],
        [0, L.padY]
    ], lodSeg(20, 14));
    const padMesh = markNamedPart(makeMesh('chrono_teleport_pad', padGeo, matTrim));
    animGroup.add(padMesh);

    const padTrimGeo = new THREE.TorusGeometry(L.rPad * 0.96, 0.022 * S, 8, lodSeg(24, 16));
    padTrimGeo.rotateX(Math.PI * 0.5);
    const padTrim = makeMesh('chrono_pad_bezel', padTrimGeo, matHardware);
    padTrim.position.set(0, L.padY - 0.006 * S, 0);
    animGroup.add(padTrim);

    mountSurfaceDecal('chrono_pad_dial_decal', padMesh, matPadDial, [L.rPad * 1.66, L.rPad * 1.66], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // Front Boarding Ramp (+Z)
    const rampPts = [
        [0, 0],
        [0.44 * S, 0],
        [0.44 * S, 0.04 * S],
        [0.06 * S, L.deckY - 0.01 * S],
        [0, L.deckY - 0.01 * S]
    ];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, 0.68 * S, 0.015 * S, { axis: 'x', bevelSegments: 1 }));
    const rampMesh = markNamedPart(makeMesh('chrono_front_ramp', rampGeo, matTrim));
    rampMesh.position.set(0, 0, L.rDeck - 0.14 * S);
    animGroup.add(rampMesh);

    const bumperGeo = makeRoundedBox(0.08 * S, 0.10 * S, 0.36 * S, 0.018 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const bumper = makeMesh(`chrono_ramp_curb_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matHardware);
        bumper.position.set(sgn * 0.38 * S, 0.06 * S, L.rDeck + 0.08 * S);
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // 2. Rear Power Transformer, Cooling Fins & Lateral Pipe Ports (-Z)
    const rearHousing = markNamedPart(makeMesh(
        'chrono_rear_transformer',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.62 * S, 0.42 * S, 0.035 * S, 2, 2.5)),
        matHousing
    ));
    rearHousing.position.set(0, L.baseH + 0.29 * S, L.rearZ);
    animGroup.add(rearHousing);

    const finGeo = makeRoundedBox(0.66 * S, 0.028 * S, 0.07 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`chrono_cooling_fin_${i + 1}`, finGeo, matTrim);
        fin.position.set(0, L.baseH + 0.12 * S + i * 0.11 * S, L.rearZ - 0.22 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const gaugePodGeo = makeLatheProfile([
        [0, 0],
        [0.11 * S, 0],
        [0.11 * S, 0.06 * S],
        [0.095 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 14);
    const gaugePod = makeMesh('chrono_rear_gauge_pod', gaugePodGeo, matHardware);
    gaugePod.rotation.x = -Math.PI * 0.5;
    gaugePod.position.set(-0.24 * S, L.baseH + 0.42 * S, L.rearZ - 0.20 * S);
    animGroup.add(gaugePod);

    mountSurfaceDecal('chrono_pressure_gauge_decal', gaugePod, matGauge, [0.165 * S, 0.165 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // Status Beacon Mast (asymmetric rear-right)
    const beaconBase = makeMesh('chrono_beacon_base', makeLatheProfile([
        [0, 0],
        [0.07 * S, 0],
        [0.07 * S, 0.045 * S],
        [0.045 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 10), matTrim);
    beaconBase.position.set(0.28 * S, L.baseH + 0.59 * S, L.rearZ);
    const beaconBulb = makeMesh('chrono_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(0.28 * S, L.baseH + 0.69 * S, L.rearZ);
    animGroup.add(beaconBase, beaconBulb);

    // Flanged Lateral Pipe Ports (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.035 * S],
        [0.105 * S, 0.035 * S],
        [0.105 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`chrono_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.41 * S, L.portY, L.rearZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Central Spindle Pedestal (grounds outer gyroscopic ring mechanically)
    const spindleTopY = L.coreY - L.rRingOuter + 0.02 * S;
    const spindleGeo = makeLatheProfile([
        [0, L.padY - 0.01 * S],
        [0.16 * S, L.padY - 0.01 * S],
        [0.13 * S, L.padY + 0.06 * S],
        [0.085 * S, spindleTopY - 0.05 * S],
        [0.11 * S, spindleTopY],
        [0, spindleTopY]
    ], 14);
    const spindleMesh = markNamedPart(makeMesh('chrono_center_spindle', spindleGeo, matTrim));
    animGroup.add(spindleMesh);

    // 4. Multi-Axis Gyroscopic Chronosphere Rings & Energy Core
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rRingOuter, 0.044 * S, 10, lodSeg(32, 20));
    ringOuterPivot.add(markNamedPart(makeMesh('chrono_outer_ring', outerTorusGeo, matRingOuter)));

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.13 * S, 0.02 * S, 1, 2.5));
    const stripGeo = makeRoundedBox(0.03 * S, 0.07 * S, 0.142 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const cx = Math.cos(ang) * L.rRingOuter;
        const cy = Math.sin(ang) * L.rRingOuter;
        const clampMesh = makeMesh(`chrono_outer_clamp_${i + 1}`, clampGeo, matRingOuter);
        clampMesh.position.set(cx, cy, 0);
        clampMesh.rotation.z = ang;
        ringOuterPivot.add(clampMesh);
        const strip = makeMesh(`chrono_outer_strip_${i + 1}`, stripGeo, matGlow, false);
        strip.position.set(cx, cy, 0);
        strip.rotation.z = ang;
        ringOuterPivot.add(strip);
    }
    clampGeo.dispose();
    stripGeo.dispose();

    // Inner Pitch Ring nested inside Outer Ring
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rRingInner, 0.034 * S, 10, lodSeg(28, 18));
    innerTorusGeo.rotateY(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('chrono_inner_ring', innerTorusGeo, matRingInner)));

    // Twin X-Axis Trunnion Pins connecting Outer Ring to Inner Ring
    const pinGeo = makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.028 * S, (L.rRingOuter - L.rRingInner) + 0.05 * S],
        [0, (L.rRingOuter - L.rRingInner) + 0.05 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const pin = makeMesh(`chrono_trunnion_pin_${sgn > 0 ? 'l' : 'r'}`, pinGeo, matRingOuter);
        pin.rotation.z = -sgn * Math.PI * 0.5;
        pin.position.set(sgn * (L.rRingInner - 0.02 * S), 0, 0);
        ringOuterPivot.add(pin);
    }
    pinGeo.dispose();

    const prongGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.012 * S, 0.11 * S],
        [0, 0.125 * S]
    ], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const prong = makeMesh(`chrono_inner_prong_${i + 1}`, prongGeo, matRingInner);
        prong.position.set(0, Math.sin(ang) * L.rRingInner, Math.cos(ang) * L.rRingInner);
        prong.rotation.x = Math.PI * 0.5 - ang;
        ringInnerPivot.add(prong);
    }
    prongGeo.dispose();

    // Central Levitating Chronosphere Energy Core
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.85 }
    }));

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore * 0.72, 1)));
    const coreCrystal = markNamedPart(makeMesh('chrono_energy_crystal', coreCrystalGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreGlass = markNamedPart(makeMesh('chrono_core_containment_orb', new THREE.SphereGeometry(L.rCore, 16, 12), matGlass, false));
    coreGlass.userData.allowFloat = true;
    corePivot.add(coreGlass);

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.04, 0.014 * S, 8, 20);
    coreBandGeo.rotateX(Math.PI * 0.5);
    const coreBand = makeMesh('chrono_core_meridian', coreBandGeo, matRingInner, false);
    coreBand.userData.allowFloat = true;
    corePivot.add(coreBand);

    // 5. Radial Containment Pylons (strictly outside outer ring sweep cylinder)
    const pylonFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.28 * S, 0.025 * S, 1, 2.5));
    const pylonBoltGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    const pylonCoilGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.04 * S],
        [0.068 * S, 0.055 * S],
        [0.092 * S, 0.09 * S],
        [0.065 * S, 0.115 * S],
        [0.088 * S, 0.15 * S],
        [0.052 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 12);
    const pylonTipGeo = new THREE.SphereGeometry(0.048 * S, 10, 8);

    const pylonAngles = pylonCount === 4
        ? [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75]
        : [Math.PI * 0.22, Math.PI * 0.78, Math.PI * 1.5];

    for (let i = 0; i < pylonAngles.length; i++) {
        const ang = pylonAngles[i];
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const px = cosA * L.rPylon;
        const pz = sinA * L.rPylon;

        const foot = makeMesh(`chrono_pylon_foot_${i + 1}`, pylonFootGeo, matTrim);
        foot.position.set(px, L.baseH + 0.05 * S, pz);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const bolt = makeMesh(`chrono_pylon_bolt_${i + 1}`, pylonBoltGeo, matHardware);
        bolt.position.set(cosA * (L.rPylon + 0.12 * S), L.baseH + 0.015 * S, sinA * (L.rPylon + 0.12 * S));
        animGroup.add(bolt);

        const midX = cosA * (L.rPylon + 0.05 * S);
        const midZ = sinA * (L.rPylon + 0.05 * S);
        const topX = cosA * (L.rPylon - 0.12 * S);
        const topZ = sinA * (L.rPylon - 0.12 * S);

        const lowerShaft = makeStrutBetween(
            `chrono_pylon_lower_${i + 1}`,
            [px, L.baseH + 0.06 * S, pz],
            [midX, L.baseH + 0.88 * S, midZ],
            [0.068 * S, 0.054 * S],
            matHousing,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        const upperShaft = makeStrutBetween(
            `chrono_pylon_upper_${i + 1}`,
            [midX, L.baseH + 0.86 * S, midZ],
            [topX, L.pylonTopY - 0.12 * S, topZ],
            [0.054 * S, 0.044 * S],
            matHousing,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `chrono_pylon_brace_${i + 1}`,
            [cosA * (L.rBase * 0.90), L.baseH - 0.01 * S, sinA * (L.rBase * 0.90)],
            [midX, L.baseH + 0.62 * S, midZ],
            [0.032 * S, 0.026 * S],
            matHardware,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );

        const coil = makeMesh(`chrono_pylon_coil_${i + 1}`, pylonCoilGeo, matHardware);
        coil.position.set(topX, L.pylonTopY - 0.14 * S, topZ);
        animGroup.add(coil);

        const tip = makeMesh(`chrono_pylon_emitter_${i + 1}`, pylonTipGeo, matGlow, false);
        tip.position.set(topX, L.pylonTopY + 0.06 * S, topZ);
        animGroup.add(tip);

        if (i === 0) {
            markNamedPart(lowerShaft);
            markNamedPart(upperShaft);
        }
    }
    pylonFootGeo.dispose();
    pylonBoltGeo.dispose();
    pylonCoilGeo.dispose();
    pylonTipGeo.dispose();

    // 6. Asymmetric Side Telemetry Control Console (+X, +Z outside sweep cylinder)
    if (L.hasControlConsole) {
        const cx = 1.04 * S;
        const cz = 0.62 * S;
        const consoleBase = markNamedPart(makeMesh(
            'chrono_console_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.72 * S, 0.28 * S, 0.03 * S, 2, 2.5)),
            matHousing
        ));
        consoleBase.position.set(cx, 0.36 * S, cz);
        consoleBase.rotation.y = -0.45;
        animGroup.add(consoleBase);

        const consoleHead = markNamedPart(makeMesh(
            'chrono_console_display',
            makeRecessedPanel(0.42 * S, 0.30 * S, 0.12 * S, 0.035 * S, 0.025 * S, 0.015 * S, { upAxis: '+z' }),
            matTrim
        ));
        consoleHead.position.set(cx, 0.80 * S, cz);
        consoleHead.rotation.order = 'YXZ';
        consoleHead.rotation.y = -0.45;
        consoleHead.rotation.x = -0.42;
        animGroup.add(consoleHead);

        mountSurfaceDecal('chrono_console_screen_decal', consoleHead, matConsoleHud, [0.32 * S, 0.21 * S], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.022 * S,
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const cablePts = [
            [cx - 0.14 * S, 0.12 * S, cz - 0.06 * S],
            [cx - 0.28 * S, 0.07 * S, cz - 0.14 * S],
            [0.72 * S, 0.08 * S, 0.42 * S]
        ];
        const cableMesh = makeMesh(
            'chrono_console_cable',
            makeTaperedTube(cablePts, [0.032 * S, 0.032 * S, 0.036 * S], 12, 8),
            matTrim
        );
        animGroup.add(cableMesh);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.57 * S, L.portY, L.rearZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.57 * S, L.portY, L.rearZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, deckMesh, rearHousing], {
        name: 'col_chrono_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    addAutoCollider(ringOuterPivot, {
        name: 'col_chrono_rings',
        type: 'sphere',
        parentNode: animGroup,
        layer: 'mechanism'
    });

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