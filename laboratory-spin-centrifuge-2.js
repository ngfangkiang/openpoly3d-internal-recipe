// Asset: laboratory_spin_centrifuge | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Benchtop refrigerated clinical spin centrifuge with articulated domed lid, hollow stainless chamber, and radial-AO spinning sample rotor.
// Rig: rotary_mechanism (rotor_pivot + hinged lid_pivot) | Sub-Archetype: 16C_precision_machinery

export const meta = {
    id: 'laboratory_spin_centrifuge',
    name: 'Laboratory Spin Centrifuge',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'openable_lid', 'sample_processing', 'pipe_ports'],
    sceneTags: ['centrifuge', 'laboratory', 'science', 'medical', 'rotor', 'machinery', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'cryo_slate', 'bio_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasSampleRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Bench Centrifuge', values: { colorway: 'clinical_white', accentColor: '', tubeCount: 6, hasSampleRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Tube Unit', values: { colorway: 'cryo_slate', accentColor: '', tubeCount: 4, hasSampleRack: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Open 8-Tube Bio-Rotor', values: { colorway: 'bio_amber', accentColor: '', tubeCount: 8, hasSampleRack: true, openAmount: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Active Spin', values: { colorway: 'clinical_white', accentColor: '#00E5FF', tubeCount: 6, hasSampleRack: true, openAmount: 0.45, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cryo Slate 8-Tube', values: { colorway: 'cryo_slate', accentColor: '#3FB950', tubeCount: 8, hasSampleRack: false, openAmount: 0.65, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['laboratory_optical_microscope', 'biohazard_sample_incubator', 'clinical_reagent_autoclave', 'modular_lab_workstation'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'cryo_slate', 'bio_amber'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeCount = clampInt(options.tubeCount, 4, 8, 6);
    const hasSampleRack = options.hasSampleRack !== undefined ? Boolean(options.hasSampleRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeCount, hasSampleRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { housing: '#EAF0F6', trim: '#2E3642', steel: '#BCC8D4', rotor: '#2F6FD6', rubber: '#232830', capA: '#C93B4B', capB: '#2F6FD6', glow: '#00E5FF' },
        cryo_slate: { housing: '#4A5564', trim: '#222831', steel: '#C4D0DC', rotor: '#3B8C5A', rubber: '#1C2026', capA: '#3FB950', capB: '#D4A24C', glow: '#3FB950' },
        bio_amber: { housing: '#D8CFC2', trim: '#343A44', steel: '#B6C0CA', rotor: '#C87D2E', rubber: '#252930', capA: '#FF9E2C', capB: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footH: 0.042 * S,
        rFoot: 0.044 * S,
        bodyW: 0.64 * S,
        lowerH: 0.14 * S,
        upperH: 0.21 * S,
        deckY: 0.392 * S,
        chamberD: 0.56 * S,
        chamberZ: -0.05 * S,
        wallBorder: 0.068 * S,
        chamberDepth: 0.165 * S,
        chamberFloorY: 0.227 * S,
        rChamber: 0.204 * S,
        rChamberInner: 0.190 * S,
        rRotor: 0.138 * S,
        rotorY: 0.248 * S,
        rTube: 0.017 * S,
        rTubeOrbit: 0.102 * S,
        lidW: 0.60 * S,
        lidD: 0.52 * S,
        lidThick: 0.044 * S,
        lidHingeZ: -0.30 * S,
        rWindow: 0.158 * S,
        rGauge: 0.068 * S,
        rDial: 0.024 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matHousing = makeMat('mat_centrifuge_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.36, metalness: 0.08,
        clearcoat: 0.28, clearcoatRoughness: 0.20, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_centrifuge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.60, metalness: 0.06
    });
    const matRubber = makeMat('mat_centrifuge_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_centrifuge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_centrifuge_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_centrifuge_glass', 'glass_clear', {
        color: '#9ADCF8', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCapA = makeMat('mat_centrifuge_cap_a', 'cloth_accent', {
        color: pal.capA, roughness: 0.50, metalness: 0.02
    });
    const matCapB = makeMat('mat_centrifuge_cap_b', 'cloth_accent', {
        color: pal.capB, roughness: 0.50, metalness: 0.02
    });
    const matGlow = makeMat('mat_centrifuge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_centrifuge_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('14,800', 28, 108, 300);
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RPM', 340, 104, 120);
        ctx2d.fillStyle = '#8FA6BC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('TEMP  4.0 C', 28, 168, 220);
        ctx2d.fillText('TIME  08:45', 268, 168, 210);
        ctx2d.fillStyle = '#162636';
        ctx2d.fillRect(28, 194, w - 56, 26);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 194, (w - 56) * 0.72, 26);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_centrifuge_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#141B24';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 8 ? '#FF3B6B' : '#B8C4D0';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * (r - 28), cy + Math.sin(ang) * (r - 28));
            ctx2d.lineTo(cx + Math.cos(ang) * (r - 12), cy + Math.sin(ang) * (r - 12));
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kRCF', cx, cy + 56, 110);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34); ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matRearSpec = makeCanvasDecal('mat_centrifuge_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9BA8B6';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('MODEL CF-14K PRO', 22, 46, 212);
        ctx2d.fillStyle = '#9BA8B6';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('220V ~ 50/60Hz 850W', 22, 82, 212);
        ctx2d.fillText('MAX RCF: 21,380 x g', 22, 110, 212);
    }, { width: 256, height: 128, transparent: false, roughness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_centrifuge_housing) matByName.mat_centrifuge_housing.color.set(p.housing);
        if (matByName.mat_centrifuge_trim) matByName.mat_centrifuge_trim.color.set(p.trim);
        if (matByName.mat_centrifuge_steel) matByName.mat_centrifuge_steel.color.set(p.steel);
        if (matByName.mat_centrifuge_rotor) matByName.mat_centrifuge_rotor.color.set(p.rotor);
        if (matByName.mat_centrifuge_cap_a) matByName.mat_centrifuge_cap_a.color.set(p.capA);
        if (matByName.mat_centrifuge_cap_b) matByName.mat_centrifuge_cap_b.color.set(p.capB);
        if (matByName.mat_centrifuge_glow) {
            matByName.mat_centrifuge_glow.color.set(g);
            setDayEmissive(matByName.mat_centrifuge_glow, g, 0.32);
            setNightEmissive(matByName.mat_centrifuge_glow, g, 1.55);
        }
        if (matByName.mat_centrifuge_lcd) {
            setDayEmissive(matByName.mat_centrifuge_lcd, g, 0.30);
            setNightEmissive(matByName.mat_centrifuge_lcd, g, 1.35);
        }
        if (matByName.mat_centrifuge_gauge) {
            setDayEmissive(matByName.mat_centrifuge_gauge, g, 0.18);
            setNightEmissive(matByName.mat_centrifuge_gauge, g, 0.95);
        }
    });

    // 1. Anti-vibration rubber feet (4 corners, seated at y = 0)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.55],
        [L.rFoot * 0.72, L.footH * 0.75], [L.rFoot * 0.72, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`centrifuge_foot_${tag}`, footGeo, matRubber));
            foot.position.set(sx * (L.bodyW * 0.38), 0, L.chamberZ + sz * (L.chamberD * 0.38) + (sz > 0 ? 0.05 * S : 0));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Stepped lower motor/compressor base & upper hollow chamber deck
    const lowerBase = markNamedPart(makeMesh(
        'centrifuge_lower_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.022 * S, L.lowerH, L.chamberD + 0.09 * S, 0.024 * S, 2, L.smooth)),
        matTrim
    ));
    lowerBase.position.set(0, L.footH + L.lowerH * 0.5, L.chamberZ + 0.045 * S);
    animGroup.add(lowerBase);

    const upperDeck = markNamedPart(makeMesh(
        'centrifuge_chamber_deck',
        makeRecessedPanel(L.bodyW, L.upperH, L.chamberD, L.wallBorder, L.chamberDepth, 0.022 * S, { upAxis: '+y' }),
        matHousing
    ));
    upperDeck.position.set(0, L.footH + L.lowerH + L.upperH * 0.5, L.chamberZ);
    animGroup.add(upperDeck);

    // Cylindrical stainless-steel spin chamber bowl + rubber top seal gasket
    const bowlGeo = makeLatheProfile([
        [0, 0], [L.rChamber, 0], [L.rChamber, L.chamberDepth - 0.008 * S],
        [L.rChamberInner, L.chamberDepth - 0.008 * S], [L.rChamberInner, 0.014 * S], [0, 0.014 * S]
    ], 24);
    const bowlMesh = markNamedPart(makeMesh('centrifuge_steel_bowl', bowlGeo, matSteel));
    bowlMesh.position.set(0, L.chamberFloorY + 0.004 * S, L.chamberZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const gasketGeo = new THREE.TorusGeometry(L.rChamber - 0.004 * S, 0.010 * S, 8, 24);
    gasketGeo.rotateX(Math.PI * 0.5);
    const gasketMesh = makeMesh('centrifuge_lid_gasket', gasketGeo, matRubber);
    gasketMesh.position.set(0, L.deckY + 0.003 * S, L.chamberZ);
    animGroup.add(gasketMesh);
    gasketGeo.dispose();

    // 3. Sloped Front Digital Control Console (+Z face)
    const consoleBase = markNamedPart(makeMesh(
        'centrifuge_console_housing',
        makeRoundedBox(L.bodyW - 0.036 * S, 0.165 * S, 0.155 * S, 0.020 * S, 2, L.smooth),
        matHousing
    ));
    consoleBase.position.set(0, L.footH + L.lowerH + 0.068 * S, L.chamberZ + L.chamberD * 0.5 + 0.048 * S);
    animGroup.add(consoleBase);

    const consolePanel = markNamedPart(makeMesh(
        'centrifuge_control_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.085 * S, 0.145 * S, 0.034 * S, 0.010 * S, 2, 2.55)),
        matTrim
    ));
    consolePanel.position.set(0, L.footH + L.lowerH + 0.132 * S, L.chamberZ + L.chamberD * 0.5 + 0.072 * S);
    consolePanel.rotation.x = -0.58;
    animGroup.add(consolePanel);

    mountSurfaceDecal('centrifuge_lcd_screen', consolePanel, matScreen, [0.275 * S, 0.102 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [-0.095 * S, 0.004 * S], parent: consolePanel
    });

    const statusBar = makeMesh('centrifuge_status_led', makeRoundedBox(0.275 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
    statusBar.position.set(-0.095 * S, -0.056 * S, 0.019 * S);
    consolePanel.add(statusBar);

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.15, 0], [L.rDial * 1.15, 0.010 * S],
        [L.rDial, 0.012 * S], [L.rDial * 0.92, 0.030 * S], [0, 0.030 * S]
    ], 14);
    dialGeo.rotateX(Math.PI * 0.5);
    const rpmDial = markNamedPart(makeMesh('centrifuge_rpm_dial', dialGeo, matSteel));
    rpmDial.position.set(0.115 * S, 0.016 * S, 0.014 * S);
    consolePanel.add(rpmDial);
    dialGeo.dispose();

    const btnGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.5);
    const btnConfigs = [
        { name: 'centrifuge_btn_start', x: 0.088 * S, y: -0.034 * S, mat: matCapB },
        { name: 'centrifuge_btn_stop', x: 0.138 * S, y: -0.034 * S, mat: matCapA },
        { name: 'centrifuge_btn_lid', x: 0.188 * S, y: -0.034 * S, mat: matSteel }
    ];
    for (const bc of btnConfigs) {
        const btn = makeMesh(bc.name, btnGeo, bc.mat);
        btn.position.set(bc.x, bc.y, 0.018 * S);
        consolePanel.add(btn);
    }
    btnGeo.dispose();

    // 4. Spinning Rotor Assembly (rotor_pivot — zeroed rest pose + idleMotion)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.chamberZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorBodyGeo = makeLatheProfile([
        [0, -0.014 * S], [0.036 * S, -0.014 * S], [0.036 * S, 0.010 * S],
        [L.rRotor, 0.018 * S], [L.rRotor * 0.96, 0.056 * S],
        [0.068 * S, 0.082 * S], [0.042 * S, 0.082 * S], [0, 0.082 * S]
    ], 20);
    rotorPivot.add(markNamedPart(makeMesh('centrifuge_rotor_disc', rotorBodyGeo, matRotor)));
    rotorBodyGeo.dispose();

    const lockKnobGeo = makeLatheProfile([
        [0, 0.078 * S], [0.034 * S, 0.078 * S], [0.030 * S, 0.106 * S],
        [0.038 * S, 0.112 * S], [0.034 * S, 0.128 * S], [0, 0.128 * S]
    ], 14);
    rotorPivot.add(makeMesh('centrifuge_rotor_lock_knob', lockKnobGeo, matSteel));
    lockKnobGeo.dispose();

    const sleeveGeo = makeLatheProfile([
        [0, 0], [L.rTube * 1.24, 0], [L.rTube * 1.24, 0.072 * S], [0, 0.072 * S]
    ], 10);
    const vialGlassGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rTube * 0.96, 0.018 * S], [L.rTube * 0.96, 0.108 * S], [0, 0.108 * S]
    ], 10);
    const liquidGeo = makeLatheProfile([
        [0, 0.018 * S], [L.rTube * 0.78, 0.022 * S], [L.rTube * 0.78, 0.078 * S], [0, 0.078 * S]
    ], 8);
    const capGeo = makeLatheProfile([
        [0, 0.104 * S], [L.rTube * 1.12, 0.104 * S], [L.rTube * 1.06, 0.124 * S], [0, 0.124 * S]
    ], 10);

    for (let i = 0; i < tubeCount; i++) {
        const ang = (i / tubeCount) * Math.PI * 2;
        const holder = new THREE.Group();
        holder.name = `centrifuge_tube_holder_${i + 1}`;
        holder.position.set(Math.cos(ang) * L.rTubeOrbit, 0.024 * S, Math.sin(ang) * L.rTubeOrbit);
        holder.rotation.y = -ang;
        holder.rotation.z = -0.44;
        holder.add(makeMesh(`centrifuge_tube_sleeve_${i + 1}`, sleeveGeo, matSteel));
        holder.add(makeMesh(`centrifuge_tube_liquid_${i + 1}`, liquidGeo, matGlow, false));
        holder.add(makeMesh(`centrifuge_tube_glass_${i + 1}`, vialGlassGeo, matGlass, false));
        holder.add(makeMesh(`centrifuge_tube_cap_${i + 1}`, capGeo, i % 2 === 0 ? matCapA : matCapB));
        rotorPivot.add(holder);
    }

    // 5. Hinged Domed Viewing Lid (lid_pivot at upper-rear rim, Zeroed Rest Pose)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckY, L.lidHingeZ], {
        role: 'lid_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-92, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (86 * Math.PI / 180), 0, 0] });

    const hingeGeo = makeLatheProfile([[0, -0.036 * S], [0.020 * S, -0.036 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]], 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const knuckle = makeMesh(`centrifuge_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
        knuckle.position.set(sx * 0.19 * S, 0.004 * S, 0);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    const lidCenterZ = L.chamberZ - L.lidHingeZ;
    const hw = L.lidW * 0.5, hd = L.lidD * 0.5, rc = 0.065 * S;
    const lidOuterPts = [];
    const corners = [[hw - rc, hd - rc, 0], [-hw + rc, hd - rc, Math.PI * 0.5], [-hw + rc, -hd + rc, Math.PI], [hw - rc, -hd + rc, Math.PI * 1.5]];
    for (const [cx, cy, a0] of corners) {
        for (let k = 0; k <= 4; k++) {
            const a = a0 + (k / 4) * Math.PI * 0.5;
            lidOuterPts.push([cx + Math.cos(a) * rc, cy + Math.sin(a) * rc]);
        }
    }
    const lidHolePts = [];
    for (let k = 0; k < 20; k++) {
        const a = -(k / 20) * Math.PI * 2;
        lidHolePts.push([Math.cos(a) * L.rWindow, Math.sin(a) * L.rWindow]);
    }
    const lidShellGeo = makeBeveledExtrude(lidOuterPts, L.lidThick, 0.010 * S, {
        axis: 'y', bevelSegments: 2, holes: [lidHolePts]
    });
    const lidShell = markNamedPart(makeMesh('centrifuge_lid_shell', lidShellGeo, matHousing));
    lidShell.position.set(0, L.lidThick * 0.5 + 0.004 * S, lidCenterZ);
    lidOff.add(lidShell);
    lidShellGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rWindow + 0.006 * S, 0.014 * S, 10, 24);
    bezelRingGeo.rotateX(Math.PI * 0.5);
    const bezelRing = makeMesh('centrifuge_window_bezel', bezelRingGeo, matSteel);
    bezelRing.position.set(0, L.lidThick + 0.006 * S, lidCenterZ);
    lidOff.add(bezelRing);
    bezelRingGeo.dispose();

    const domeGeo = makeLatheProfile([
        [L.rWindow + 0.004 * S, 0], [L.rWindow * 0.90, 0.022 * S],
        [L.rWindow * 0.62, 0.044 * S], [L.rWindow * 0.28, 0.056 * S], [0, 0.060 * S]
    ], 22);
    const lidDome = markNamedPart(makeMesh('centrifuge_window_dome', domeGeo, matGlass, false));
    lidDome.position.set(0, L.lidThick + 0.002 * S, lidCenterZ);
    lidOff.add(lidDome);
    domeGeo.dispose();

    const latchMesh = makeMesh('centrifuge_lid_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5)), matSteel);
    latchMesh.position.set(0, L.lidThick * 0.55, lidCenterZ + hd + 0.012 * S);
    lidOff.add(latchMesh);

    // 6. Left (+X) Side Analog Gauge & Recessed Carry Handles
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.026 * S], [L.rGauge, 0.030 * S], [0, 0.030 * S]
    ], 18);
    gaugeHousingGeo.rotateZ(-Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('centrifuge_side_gauge_pod', gaugeHousingGeo, matSteel));
    gaugePod.position.set(L.bodyW * 0.5 - 0.006 * S, L.footH + L.lowerH + 0.115 * S, L.chamberZ + 0.08 * S);
    animGroup.add(gaugePod);
    gaugeHousingGeo.dispose();

    mountSurfaceDecal('centrifuge_side_gauge_dial', gaugePod, matGauge, [L.rGauge * 1.80, L.rGauge * 1.80], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const grip = makeMesh(
            `centrifuge_carry_grip_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.030 * S, 0.052 * S, 0.17 * S, 0.012 * S, 0.018 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        grip.position.set(sgn * (L.bodyW * 0.5 - 0.008 * S), L.footH + L.lowerH + 0.048 * S, L.chamberZ - 0.08 * S);
        animGroup.add(grip);
    }

    // 7. Rear (-Z) Cooling Louvers, Spec Plate, Power Inlet & Twin Vacuum/Coolant Ports
    const rearZ = L.chamberZ - L.chamberD * 0.5;
    const rearVent = markNamedPart(makeMesh(
        'centrifuge_rear_vent_bay',
        makeRecessedPanel(0.32 * S, 0.145 * S, 0.032 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearVent.position.set(-0.08 * S, L.footH + L.lowerH + 0.095 * S, rearZ + 0.008 * S);
    animGroup.add(rearVent);

    const louverGeo = makeRoundedBox(0.275 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`centrifuge_rear_louver_${i + 1}`, louverGeo, matRubber);
        slat.position.set(-0.08 * S, L.footH + L.lowerH + 0.052 * S + i * 0.028 * S, rearZ - 0.004 * S);
        slat.rotation.x = 0.25;
        animGroup.add(slat);
    }
    louverGeo.dispose();

    const specPlate = makeMesh('centrifuge_rear_spec_plate', makeRoundedBox(0.16 * S, 0.08 * S, 0.012 * S, 0.003 * S, 1, 2.5), matSteel);
    specPlate.position.set(0.19 * S, L.footH + L.lowerH + 0.125 * S, rearZ - 0.004 * S);
    animGroup.add(specPlate);
    mountSurfaceDecal('centrifuge_rear_spec_decal', specPlate, matRearSpec, [0.145 * S, 0.070 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const powerSwitch = makeMesh('centrifuge_power_switch', makeRoundedBox(0.038 * S, 0.048 * S, 0.022 * S, 0.004 * S, 1, 2.5), matCapA);
    powerSwitch.position.set(0.19 * S, L.footH + L.lowerH + 0.042 * S, rearZ - 0.008 * S);
    animGroup.add(powerSwitch);

    const portGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0.022 * S, 0.018 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    portGeo.rotateX(-Math.PI * 0.5);
    const portY = L.footH + L.lowerH * 0.55;
    for (const [idx, px] of [-0.14 * S, 0.14 * S].entries()) {
        const port = makeMesh(`centrifuge_rear_port_${idx === 0 ? 'a' : 'b'}`, portGeo, matSteel);
        port.position.set(px, portY, rearZ - 0.006 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    // 8. Optional Side-Mounted Spare Sample Vial Caddy (structure knob: hasSampleRack)
    if (hasSampleRack) {
        const rackX = -(L.bodyW * 0.5 + 0.056 * S);
        const rackBaseY = L.footH + L.lowerH * 0.55;
        const rackZ = L.chamberZ + 0.06 * S;
        const rackBracket = markNamedPart(makeMesh('centrifuge_rack_bracket', makeRoundedBox(0.125 * S, 0.022 * S, 0.22 * S, 0.006 * S, 1, 2.5), matTrim));
        rackBracket.position.set(rackX + 0.012 * S, rackBaseY, rackZ);
        const rackTopPlate = makeMesh('centrifuge_rack_top_guide', makeRoundedBox(0.095 * S, 0.014 * S, 0.21 * S, 0.005 * S, 1, 2.5), matSteel);
        rackTopPlate.position.set(rackX, rackBaseY + 0.088 * S, rackZ);
        animGroup.add(rackBracket, rackTopPlate);

        for (const sz of [-0.088 * S, 0.088 * S]) {
            makeStrutBetween(
                `centrifuge_rack_post_${sz > 0 ? 'f' : 'b'}`,
                [rackX, rackBaseY + 0.006 * S, rackZ + sz],
                [rackX, rackBaseY + 0.088 * S, rackZ + sz],
                0.007 * S, matSteel, { parent: animGroup, embed: 0.008 * S }
            );
        }
        for (let i = 0; i < 4; i++) {
            const tz = rackZ - 0.066 * S + i * 0.044 * S;
            const vialGrp = new THREE.Group();
            vialGrp.name = `centrifuge_spare_vial_${i + 1}`;
            vialGrp.position.set(rackX, rackBaseY + 0.006 * S, tz);
            vialGrp.add(makeMesh(`centrifuge_spare_liquid_${i + 1}`, liquidGeo, matGlow, false));
            vialGrp.add(makeMesh(`centrifuge_spare_glass_${i + 1}`, vialGlassGeo, matGlass, false));
            vialGrp.add(makeMesh(`centrifuge_spare_cap_${i + 1}`, capGeo, i % 2 === 0 ? matCapA : matCapB));
            animGroup.add(vialGrp);
        }
    }
    sleeveGeo.dispose();
    vialGlassGeo.dispose();
    liquidGeo.dispose();
    capGeo.dispose();

    // 9. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-0.14 * S, portY, rearZ - 0.054 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.14 * S, portY, rearZ - 0.054 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', rotorPivot, [0, 0.085 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_centrifuge_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(lidOff, { name: 'col_centrifuge_lid', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}