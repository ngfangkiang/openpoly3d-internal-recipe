// Asset: rotor_centrifuge | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Y-axis rotor + X-hinge lid + hydraulic damper)
// PBR: Matte rubber plinth (0.88) | Powder-coated drum (0.42) | CNC billet rotor (0.20, radial_y AO) | Armored glass (0.10)

export const meta = {
    id: 'rotor_centrifuge',
    name: 'Industrial Rotor Centrifuge',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'openable_lid'],
    sceneTags: ['centrifuge', 'rotor', 'laboratory', 'factory', 'machinery', 'industrial', 'precision'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_steel', options: ['clinical_steel', 'industrial_amber', 'bio_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucketCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasCoolingManifold: { type: 'boolean', group: 'structure', default: true },
        lidOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical 6-Bucket Hero',
            values: { colorway: 'clinical_steel', accentColor: '', bucketCount: 6, hasCoolingManifold: true, lidOpen: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Bucket Bench',
            values: { colorway: 'industrial_amber', accentColor: '', bucketCount: 4, hasCoolingManifold: false, lidOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Bucket Open Bay',
            values: { colorway: 'bio_cobalt', accentColor: '', bucketCount: 8, hasCoolingManifold: true, lidOpen: 0.75, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Telemetry',
            values: { colorway: 'clinical_steel', accentColor: '#00E5FF', bucketCount: 6, hasCoolingManifold: true, lidOpen: 0.45, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sealed Amber 8-Bucket',
            values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', bucketCount: 8, hasCoolingManifold: false, lidOpen: 0.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryo_sample_rack', 'industrial_compressor_unit', 'hazmat_fume_hood', 'automated_pipette_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_steel', 'industrial_amber', 'bio_cobalt'], 'clinical_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucketCount = clampInt(options.bucketCount, 4, 8, 6);
    const hasCoolingManifold = options.hasCoolingManifold !== undefined ? Boolean(options.hasCoolingManifold) : true;
    const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bucketCount, hasCoolingManifold, lidOpen, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        clinical_steel: {
            housing: '#C8D2DC',
            trim: '#3A424E',
            rotor: '#B8C4D0',
            brass: '#D4A24C',
            base: '#242932',
            glow: '#00E5FF',
            vialCap: '#2F6FD6'
        },
        industrial_amber: {
            housing: '#4A5260',
            trim: '#2A303A',
            rotor: '#D4A24C',
            brass: '#E2B45A',
            base: '#1E222A',
            glow: '#FF9E2C',
            vialCap: '#C93B4B'
        },
        bio_cobalt: {
            housing: '#2F5D8A',
            trim: '#283240',
            rotor: '#D8E2EC',
            brass: '#B8C4D0',
            base: '#1F2630',
            glow: '#3FB950',
            vialCap: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footH: 0.055 * S,
        baseW: 1.08 * S,
        baseH: 0.14 * S,
        baseD: 1.16 * S,
        drumZ: -0.08 * S,
        drumH: 0.66 * S,
        rDrumOuter: 0.43 * S,
        rDrumInner: 0.35 * S,
        drumBaseY: 0.195 * S,
        drumTopY: 0.855 * S,
        chamberFloorY: 0.44 * S,
        rotorCenterY: 0.61 * S,
        rRotorHub: 0.105 * S,
        rBucketOrbit: 0.215 * S,
        rVial: 0.036 * S,
        rLidGlass: 0.24 * S,
        portY: 0.50 * S,
        consoleW: 0.72 * S,
        consoleH: 0.44 * S,
        consoleD: 0.30 * S,
        consoleZ: 0.39 * S,
        lidOpenRad: lidOpen * (72 * Math.PI / 180)
    });

    const matBase = makeMat('mat_cent_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHousing = makeMat('mat_cent_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matRotor = makeMat('mat_cent_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_cent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCap = makeMat('mat_cent_vial_cap', 'cloth_accent', {
        color: pal.vialCap, roughness: 0.36, metalness: 0.08, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_cent_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_cent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matDanger = makeMat('mat_cent_danger', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.34, metalness: 0.06
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cent_housing) matByName.mat_cent_housing.color.set(p.housing);
        if (matByName.mat_cent_trim) matByName.mat_cent_trim.color.set(p.trim);
        if (matByName.mat_cent_rotor) matByName.mat_cent_rotor.color.set(p.rotor);
        if (matByName.mat_cent_brass) matByName.mat_cent_brass.color.set(p.brass);
        if (matByName.mat_cent_vial_cap) matByName.mat_cent_vial_cap.color.set(p.vialCap);
        if (matByName.mat_cent_glow) {
            matByName.mat_cent_glow.color.set(g);
            setDayEmissive(matByName.mat_cent_glow, g, 0.28);
            setNightEmissive(matByName.mat_cent_glow, g, 1.45);
        }
    });

    // 1. Vibration-Isolated Base Plinth, Rubber Feet & Corner Anchor Bolts
    const basePlinth = markNamedPart(makeMesh(
        'centrifuge_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.footH + L.baseH * 0.5, 0.04 * S);
    animGroup.add(basePlinth);

    const footGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0],
        [0.085 * S, 0.022 * S],
        [0.068 * S, 0.032 * S],
        [0.068 * S, L.footH + 0.015 * S],
        [0, L.footH + 0.015 * S]
    ], 12);
    const boltGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (L.baseW * 0.41);
            const fz = 0.04 * S + sz * (L.baseD * 0.40);
            const foot = makeMesh(`centrifuge_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);

            const bolt = makeMesh(`centrifuge_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(fx, L.footH + L.baseH + 0.012 * S, fz);
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Hollow Armored Containment Drum & Inner Chamber
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrumOuter * 0.96, 0],
        [L.rDrumOuter * 1.03, 0.04 * S],
        [L.rDrumOuter * 1.03, 0.10 * S],
        [L.rDrumOuter, 0.13 * S],
        [L.rDrumOuter, L.drumH - 0.05 * S],
        [L.rDrumOuter * 1.02, L.drumH - 0.02 * S],
        [L.rDrumOuter * 0.98, L.drumH],
        [L.rDrumInner + 0.025 * S, L.drumH],
        [L.rDrumInner, L.drumH - 0.025 * S],
        [L.rDrumInner, L.chamberFloorY - L.drumBaseY],
        [0.085 * S, L.chamberFloorY - L.drumBaseY],
        [0.075 * S, L.chamberFloorY - L.drumBaseY + 0.065 * S],
        [0, L.chamberFloorY - L.drumBaseY + 0.065 * S]
    ], 28));
    const drumMesh = markNamedPart(makeMesh('centrifuge_containment_drum', drumGeo, matHousing));
    drumMesh.position.set(0, L.drumBaseY - 0.015 * S, L.drumZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    // Trim collar ring around drum waist
    const waistRingGeo = makeLatheProfile([
        [L.rDrumOuter - 0.01 * S, 0],
        [L.rDrumOuter + 0.024 * S, 0.01 * S],
        [L.rDrumOuter + 0.024 * S, 0.055 * S],
        [L.rDrumOuter - 0.01 * S, 0.065 * S],
        [L.rDrumOuter - 0.01 * S, 0]
    ], 24);
    const waistRing = makeMesh('centrifuge_drum_collar', waistRingGeo, matTrim);
    waistRing.position.set(0, L.drumBaseY + 0.24 * S, L.drumZ);
    animGroup.add(waistRing);
    waistRingGeo.dispose();

    // 4 Structural Armor Ribs around drum (at 45 deg diagonals to clear ports, hinge & console)
    const ribGeo = makeRoundedBox(0.065 * S, L.drumH * 0.78, 0.085 * S, 0.014 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const rib = makeMesh(`centrifuge_drum_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(
            Math.sin(ang) * (L.rDrumOuter - 0.008 * S),
            L.drumBaseY + L.drumH * 0.46,
            L.drumZ + Math.cos(ang) * (L.rDrumOuter - 0.008 * S)
        );
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Side Pipe Flanges (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.08 * S],
        [0.14 * S, 0.08 * S],
        [0.14 * S, 0.125 * S],
        [0.095 * S, 0.125 * S],
        [0.095 * S, 0.155 * S],
        [0, 0.155 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`centrifuge_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDrumOuter - 0.015 * S), L.portY, L.drumZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Rear Power & Cooling Heatsink Module (Back-3/4 visual richness)
    const rearBox = markNamedPart(makeMesh(
        'centrifuge_rear_power_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.40 * S, 0.16 * S, 0.022 * S, 2, 2.5)),
        matTrim
    ));
    rearBox.position.set(0, L.drumBaseY + 0.24 * S, L.drumZ - L.rDrumOuter - 0.045 * S);
    animGroup.add(rearBox);

    const finGeo = makeRoundedBox(0.38 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`centrifuge_rear_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, L.drumBaseY + 0.11 * S + f * 0.072 * S, L.drumZ - L.rDrumOuter - 0.128 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_cent_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 20, 0);
            ctx2d.lineTo(i * 44 - 24, h);
            ctx2d.lineTo(i * 44 - 44, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(24, h * 0.24, w - 48, h * 0.52);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('18,000 RPM MAX', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('centrifuge_rear_hazard', rearBox, matHazardDecal, [0.34 * S, 0.14 * S], {
        face: '-z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Front Control Console, Telemetry Screen, Tactile Buttons, E-Stop & Circular Gauge
    const consoleBody = markNamedPart(makeMesh(
        'centrifuge_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.03 * S, 2, 2.5)),
        matHousing
    ));
    consoleBody.position.set(0, L.drumBaseY + L.consoleH * 0.46, L.consoleZ);
    animGroup.add(consoleBody);

    const screenBezel = makeMesh(
        'centrifuge_screen_bezel',
        makeRecessedPanel(0.42 * S, 0.20 * S, 0.05 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
        matTrim
    );
    screenBezel.position.set(-0.08 * S, L.drumBaseY + L.consoleH * 0.56, L.consoleZ + L.consoleD * 0.5 + 0.006 * S);
    animGroup.add(screenBezel);

    const matScreen = makeCanvasDecal('mat_cent_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('14,200', 28, 102, 280);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RPM', 320, 102, 120);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('4.0 C  LOCKED', 28, 174, 440);
        ctx2d.fillStyle = '#1E2C3E';
        ctx2d.fillRect(28, 200, w - 56, 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 200, (w - 56) * 0.78, 24);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('centrifuge_rpm_display', screenBezel, matScreen, [0.35 * S, 0.145 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 3 Tactile Control Buttons below screen
    const btnGeo = makeRoundedBox(0.085 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    const btnMats = [matGlow, matBrass, matTrim];
    for (let b = 0; b < 3; b++) {
        const btn = makeMesh(`centrifuge_ctrl_btn_${b + 1}`, btnGeo, btnMats[b]);
        btn.position.set(-0.21 * S + b * 0.125 * S, L.drumBaseY + L.consoleH * 0.22, L.consoleZ + L.consoleD * 0.5 + 0.012 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // Asymmetric Emergency-Stop Button + Circular Vacuum Pressure Gauge on right console cheek
    const eStopCollar = makeMesh(
        'centrifuge_estop_collar',
        makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.025 * S], [0.042 * S, 0.032 * S], [0, 0.032 * S]], 12),
        matBrass
    );
    eStopCollar.rotation.x = Math.PI * 0.5;
    eStopCollar.position.set(0.24 * S, L.drumBaseY + L.consoleH * 0.24, L.consoleZ + L.consoleD * 0.5 - 0.006 * S);
    animGroup.add(eStopCollar);

    const eStopCap = makeMesh(
        'centrifuge_estop_cap',
        makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.046 * S, 0.032 * S], [0.042 * S, 0.052 * S], [0, 0.056 * S]], 12),
        matDanger
    );
    eStopCap.rotation.x = Math.PI * 0.5;
    eStopCap.position.set(0.24 * S, L.drumBaseY + L.consoleH * 0.24, L.consoleZ + L.consoleD * 0.5 + 0.014 * S);
    animGroup.add(eStopCap);

    const rGauge = 0.072 * S;
    const gaugeBody = makeMesh(
        'centrifuge_gauge_housing',
        makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.038 * S], [rGauge * 0.88, 0.046 * S], [0, 0.046 * S]], 18),
        matTrim
    );
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(0.24 * S, L.drumBaseY + L.consoleH * 0.62, L.consoleZ + L.consoleD * 0.5 - 0.008 * S);
    animGroup.add(gaugeBody);

    const matGaugeDial = makeCanvasDecal('mat_cent_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.28, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const gaugeCapDia = rGauge * 2 * 0.84;
    mountSurfaceDecal('centrifuge_vacuum_gauge', gaugeBody, matGaugeDial, [gaugeCapDia, gaugeCapDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Concentric Spinning Rotor Assembly (rotor_pivot centered strictly at drum axis)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorCenterY, L.drumZ], {
        role: 'centrifuge_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.15 * S],
        [0.055 * S, -0.15 * S],
        [0.055 * S, -0.08 * S],
        [L.rRotorHub * 1.15, -0.06 * S],
        [L.rRotorHub * 1.32, 0.0],
        [L.rRotorHub * 1.18, 0.07 * S],
        [L.rRotorHub * 0.72, 0.11 * S],
        [0, 0.11 * S]
    ], 18));
    rotorPivot.add(markNamedPart(makeMesh('centrifuge_rotor_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const lockNutGeo = makeLatheProfile([
        [0, 0],
        [0.058 * S, 0],
        [0.064 * S, 0.025 * S],
        [0.052 * S, 0.052 * S],
        [0, 0.056 * S]
    ], 8);
    const lockNut = makeMesh('centrifuge_rotor_locknut', lockNutGeo, matBrass);
    lockNut.position.set(0, 0.102 * S, 0);
    rotorPivot.add(lockNut);
    lockNutGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.058 * S, 0.175 * S, 0.014 * S, 2, 2.5));
    const bucketGeo = makeLatheProfile([
        [0, -0.095 * S],
        [L.rVial * 1.28, -0.095 * S],
        [L.rVial * 1.36, 0.045 * S],
        [L.rVial * 1.22, 0.060 * S],
        [0, 0.060 * S]
    ], 12);
    const vialGeo = makeLatheProfile([
        [0, 0],
        [L.rVial * 0.92, 0],
        [L.rVial * 0.96, 0.065 * S],
        [L.rVial * 0.74, 0.082 * S],
        [0, 0.082 * S]
    ], 10);
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rVial * 0.86, 0],
        [L.rVial * 0.86, 0.026 * S],
        [L.rVial * 0.72, 0.032 * S],
        [0, 0.032 * S]
    ], 10);

    for (let i = 0; i < bucketCount; i++) {
        const ang = (i / bucketCount) * Math.PI * 2;
        const armGroup = new THREE.Group();
        armGroup.name = `centrifuge_rotor_station_${i + 1}`;
        armGroup.rotation.y = ang;

        const cradle = makeMesh(`centrifuge_rotor_arm_${i + 1}`, cradleGeo, matRotor);
        cradle.position.set(0, 0.005 * S, L.rBucketOrbit * 0.56);
        armGroup.add(cradle);

        const bucket = makeMesh(`centrifuge_sample_bucket_${i + 1}`, bucketGeo, matRotor);
        bucket.position.set(0, -0.005 * S, L.rBucketOrbit);
        bucket.rotation.x = 0.42;
        armGroup.add(bucket);

        const vial = makeMesh(`centrifuge_sample_vial_${i + 1}`, vialGeo, matGlow);
        vial.position.set(0, 0.036 * S, L.rBucketOrbit + 0.018 * S);
        vial.rotation.x = 0.42;
        armGroup.add(vial);

        const cap = makeMesh(`centrifuge_vial_cap_${i + 1}`, capGeo, matCap);
        cap.position.set(0, 0.108 * S, L.rBucketOrbit + 0.050 * S);
        cap.rotation.x = 0.42;
        armGroup.add(cap);

        rotorPivot.add(armGroup);
    }
    cradleGeo.dispose();
    bucketGeo.dispose();
    vialGeo.dispose();
    capGeo.dispose();

    // 5. Articulated Hinged Containment Lid + Armored Glass Viewport + Coupled Telescoping Damper
    const lidHingeZ = L.drumZ - L.rDrumOuter * 0.94;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.drumTopY, lidHingeZ], {
        role: 'containment_lid',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: lidOpen
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-L.lidOpenRad, 0, 0] });

    // Twin Rear Hinge Knuckles bridging drum to lidPivot
    const hingeGeo = makeRoundedBox(0.075 * S, 0.085 * S, 0.095 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`centrifuge_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
        knuckle.position.set(sgn * 0.14 * S, L.drumTopY - 0.015 * S, lidHingeZ);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    const lidCenterLocalZ = L.rDrumOuter * 0.94;
    const lidCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLidGlass, 0.018 * S],
        [L.rDrumOuter * 0.99, 0.0],
        [L.rDrumOuter * 1.01, 0.048 * S],
        [L.rDrumOuter * 0.86, 0.105 * S],
        [L.rLidGlass + 0.03 * S, 0.118 * S],
        [L.rLidGlass, 0.095 * S],
        [L.rLidGlass, 0.018 * S]
    ], 26));
    const lidCollar = markNamedPart(makeMesh('centrifuge_lid_collar', lidCollarGeo, matHousing));
    lidCollar.position.set(0, 0, lidCenterLocalZ);
    lidOffset.add(lidCollar);
    lidCollarGeo.dispose();

    const lidGlassGeo = makeLatheProfile([
        [0, 0.035 * S],
        [L.rLidGlass + 0.012 * S, 0.035 * S],
        [L.rLidGlass + 0.012 * S, 0.082 * S],
        [L.rLidGlass * 0.65, 0.105 * S],
        [0, 0.112 * S]
    ], 22);
    const lidGlass = markNamedPart(makeMesh('centrifuge_lid_viewport', lidGlassGeo, matGlass, false));
    lidGlass.position.set(0, 0, lidCenterLocalZ);
    lidOffset.add(lidGlass);
    lidGlassGeo.dispose();

    const lidHandle = makeMesh(
        'centrifuge_lid_latch_handle',
        makeRoundedBox(0.24 * S, 0.042 * S, 0.068 * S, 0.012 * S, 2, 2.5),
        matBrass
    );
    lidHandle.position.set(0, 0.045 * S, lidCenterLocalZ + L.rDrumOuter + 0.022 * S);
    lidOffset.add(lidHandle);

    // Coupled Hydraulic Lid Damper (left side, clears lid rim & pipe flange)
    buildTelescopingPiston(
        'lid_damper',
        animGroup,
        [L.rDrumOuter * 0.98, L.drumTopY - 0.18 * S, L.drumZ - 0.08 * S],
        lidOffset,
        [L.rDrumOuter * 0.96, 0.032 * S, lidCenterLocalZ + 0.04 * S],
        [0.022 * S, 0.012 * S],
        { cylinder: matTrim, rod: matRotor },
        { embed: 0.018 * S, maxStrokeRatio: 2.4 }
    );

    // 6. Optional External Cooling Manifold & Status Beacon Mast (Structure Knob)
    if (hasCoolingManifold) {
        const manifoldX = -(L.rDrumOuter + 0.11 * S);
        const manifoldBlock = markNamedPart(makeMesh(
            'centrifuge_cooling_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.24 * S, 0.020 * S, 2, 2.5)),
            matTrim
        ));
        manifoldBlock.position.set(manifoldX, L.drumBaseY + 0.20 * S, L.drumZ - 0.22 * S);
        animGroup.add(manifoldBlock);

        const bypassPipe = makeMesh(
            'centrifuge_cooling_pipe',
            makeTaperedTube([
                [manifoldX, L.drumBaseY + 0.34 * S, L.drumZ - 0.22 * S],
                [manifoldX, L.drumBaseY + 0.44 * S, L.drumZ - 0.22 * S],
                [-(L.rDrumOuter - 0.02 * S), L.drumBaseY + 0.44 * S, L.drumZ - 0.18 * S]
            ], 0.026 * S, 12, 10),
            matBrass
        );
        animGroup.add(bypassPipe);

        const mastStrut = makeStrutBetween(
            'centrifuge_beacon_mast',
            [manifoldX, L.drumBaseY + 0.35 * S, L.drumZ - 0.26 * S],
            [manifoldX, L.drumTopY + 0.08 * S, L.drumZ - 0.26 * S],
            0.022 * S,
            matTrim,
            { embed: 0.02 * S, parent: animGroup }
        );
        void mastStrut;

        const beaconBase = makeMesh(
            'centrifuge_beacon_base',
            makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]], 12),
            matTrim
        );
        beaconBase.position.set(manifoldX, L.drumTopY + 0.065 * S, L.drumZ - 0.26 * S);
        animGroup.add(beaconBase);

        const beaconDome = markNamedPart(makeMesh(
            'centrifuge_status_beacon',
            makeLatheProfile([
                [0, 0],
                [0.044 * S, 0],
                [0.046 * S, 0.042 * S],
                [0.032 * S, 0.068 * S],
                [0, 0.076 * S]
            ], 12),
            matGlow,
            false
        ));
        beaconDome.position.set(manifoldX, L.drumTopY + 0.105 * S, L.drumZ - 0.26 * S);
        animGroup.add(beaconDome);
    }

    // 7. Standard Pipe Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rDrumOuter + 0.14 * S), L.portY, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [+(L.rDrumOuter + 0.14 * S), L.portY, L.drumZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, drumMesh, consoleBody, rearBox], {
        name: 'col_centrifuge_body', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider([lidCollar, lidGlass], {
        name: 'col_centrifuge_lid', type: 'box', parentNode: lidOffset, layer: 'mechanism'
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