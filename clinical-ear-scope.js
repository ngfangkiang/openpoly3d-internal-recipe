// Asset: clinical_ear_scope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical Diagnostic Otoscope (Ear Scope) with Charging Dock, Swivel Magnifier & Fiber-Optic Core
export const meta = {
    id: 'clinical_ear_scope',
    name: 'Clinical Diagnostic Ear Scope',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'medical_diagnostic_tool', 'optical_inspection'],
    sceneTags: ['medical', 'otoscope', 'ear_scope', 'clinical', 'diagnostic', 'science', 'lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'surgical_teal', 'graphite_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        speculumLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        lensSwingDeg: { type: 'number', group: 'state', default: 0, min: 0, max: 75, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical White Otoscope', values: { colorway: 'clinical_white', accentColor: '', speculumLength: 0.24, hasChargingDock: true, lensSwingDeg: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Portable Teal Scope', values: { colorway: 'surgical_teal', accentColor: '', speculumLength: 0.18, hasChargingDock: false, lensSwingDeg: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Graphite Station', values: { colorway: 'graphite_pro', accentColor: '', speculumLength: 0.32, hasChargingDock: true, lensSwingDeg: 30, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Active Fiber-Optic Exam', values: { colorway: 'clinical_white', accentColor: '#00E5FF', speculumLength: 0.26, hasChargingDock: true, lensSwingDeg: 45, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Lens Field Scope', values: { colorway: 'surgical_teal', accentColor: '#FF9E2C', speculumLength: 0.22, hasChargingDock: false, lensSwingDeg: 60, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['clinical_stethoscope', 'digital_thermometer_dock', 'diagnostic_reflex_hammer', 'clinic_examination_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'surgical_teal', 'graphite_pro'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const speculumLength = clamp(options.speculumLength, 0.18, 0.32, 0.24);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const lensSwingDeg = clamp(options.lensSwingDeg, 0, 75, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, speculumLength, hasChargingDock, lensSwingDeg, nightMode, scale: S });

    const PALETTES = {
        clinical_white: { body: '#EDF2F7', trim: '#2E3642', steel: '#C2CDD8', brass: '#D4A24C', dock: '#272E3A', speculum: '#242933', glow: '#00E5FF' },
        surgical_teal: { body: '#D9EFEA', trim: '#254E58', steel: '#B8C6D2', brass: '#D4A24C', dock: '#1E3138', speculum: '#222830', glow: '#38E8B0' },
        graphite_pro: { body: '#495260', trim: '#232832', steel: '#BCC8D4', brass: '#D8AA56', dock: '#1F242C', speculum: '#1B1F26', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway });

    const dockH = hasChargingDock ? 0.16 * S : 0;
    const baseHandleY = hasChargingDock ? dockH - 0.045 * S : 0;
    const L = strictLayout({
        S,
        dockW: 0.62 * S,
        dockH,
        dockD: 0.46 * S,
        baseHandleY,
        handleH: 0.72 * S,
        rHandle: 0.088 * S,
        rCollar: 0.098 * S,
        rDial: 0.104 * S,
        neckH: 0.095 * S,
        rHead: 0.092 * S,
        headLen: 0.24 * S,
        specLen: speculumLength * S,
        rSpecBase: 0.072 * S,
        rSpecTip: 0.022 * S,
        rLens: 0.082 * S,
        headCenterY: baseHandleY + 0.72 * S + 0.095 * S + 0.082 * S,
        headRearZ: -0.09 * S,
        headFrontZ: 0.15 * S
    });

    const matBody = makeMat('mat_scope_body', 'primary_surface', { color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55 });
    const matGrip = makeMat('mat_scope_grip', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip' });
    const matDock = makeMat('mat_scope_dock', 'secondary_trim', { color: pal.dock, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matSpeculum = makeMat('mat_scope_speculum', 'secondary_trim', { color: pal.speculum, roughness: 0.76, metalness: 0.04 });
    const matSteel = makeMat('mat_scope_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_scope_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_scope_glass', 'glass_clear', { color: '#C8ECFF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
        if (matByName.mat_scope_grip) matByName.mat_scope_grip.color.set(p.trim);
        if (matByName.mat_scope_dock) matByName.mat_scope_dock.color.set(p.dock);
        if (matByName.mat_scope_speculum) matByName.mat_scope_speculum.color.set(p.speculum);
        if (matByName.mat_scope_steel) matByName.mat_scope_steel.color.set(p.steel);
        if (matByName.mat_scope_glow) {
            matByName.mat_scope_glow.color.set(g);
            setDayEmissive(matByName.mat_scope_glow, g, 0.38);
            setNightEmissive(matByName.mat_scope_glow, g, 1.65);
        }
    });

    const segMed = lodSeg(24, 14);
    const segLow = lodSeg(16, 10);

    if (hasChargingDock) {
        const dockGroup = makeGroup('charging_dock_group');
        animGroup.add(dockGroup);

        const dockPlinth = markNamedPart(makeMesh('dock_plinth', makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.042 * S, 3, roleProfile.smoothness), matDock));
        dockPlinth.position.set(0, L.dockH * 0.5, 0);
        dockGroup.add(dockPlinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * (L.dockW * 0.38), 0.012 * S, sz * (L.dockD * 0.36));
                dockGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleWell = makeMesh('dock_cradle_well', makeRecessedPanel(0.24 * S, 0.055 * S, 0.24 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' }), matBody);
        cradleWell.position.set(0, L.dockH - 0.016 * S, 0);
        dockGroup.add(cradleWell);

        const pinGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.028 * S], [0.006 * S, 0.034 * S], [0, 0.034 * S]], 10);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`dock_charge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
            pin.position.set(sx * 0.032 * S, L.dockH - 0.042 * S, 0.065 * S);
            dockGroup.add(pin);
        }
        pinGeo.dispose();

        const rearVent = makeMesh('dock_rear_vent', makeRecessedPanel(L.dockW * 0.56, L.dockH * 0.48, 0.035 * S, 0.018 * S, 0.020 * S, 0.006 * S), matGrip);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.dockH * 0.52, -L.dockD * 0.5 + 0.010 * S);
        dockGroup.add(rearVent);

        const statusStrip = makeMesh('dock_status_led', makeRoundedBox(0.14 * S, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.5), matGlow, false);
        statusStrip.position.set(-0.18 * S, L.dockH + 0.003 * S, L.dockD * 0.32);
        dockGroup.add(statusStrip);

        const caddyBase = markNamedPart(makeMesh('dock_speculum_caddy', makeRoundedBox(0.14 * S, 0.048 * S, 0.28 * S, 0.016 * S, 2, 2.55), matBody));
        caddyBase.position.set(L.dockW * 0.32, L.dockH + 0.016 * S, -0.02 * S);
        dockGroup.add(caddyBase);

        const spareGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.038 * S, 0.014 * S], [0.030 * S, 0.018 * S],
            [0.015 * S, 0.115 * S], [0.011 * S, 0.115 * S], [0.024 * S, 0.018 * S], [0, 0.014 * S]
        ], segLow);
        for (let i = 0; i < 3; i++) {
            const spare = makeMesh(`dock_spare_speculum_${i + 1}`, spareGeo, matSpeculum);
            spare.position.set(L.dockW * 0.32, L.dockH + 0.032 * S, (-0.095 + i * 0.088) * S);
            dockGroup.add(spare);
        }
        spareGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('dock_plaque_bezel', makeRoundedBox(0.30 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6), matSteel));
        mountOnBounds(plaqueHousing, dockPlinth, '+z', 0.010 * S, [0, 0, 0], dockGroup);
        const matPlaque = makeCanvasDecal('mat_scope_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#E8F4FF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('OTOSCOPE PRO 3.5V', 28, 66, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('FIBER OPTIC · LED READY', 28, 118, w - 56);
        }, { width: 512, height: 160, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('dock_plaque_face', plaqueHousing, matPlaque, [0.26 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: dockGroup });

        addAutoCollider(dockGroup, { name: 'col_charging_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    const scopeGroup = makeGroup('otoscope_body_group');
    animGroup.add(scopeGroup);

    const endCap = markNamedPart(makeMesh('handle_end_cap', makeLatheProfile([
        [0, 0], [L.rHandle * 0.88, 0], [L.rHandle * 1.02, 0.014 * S],
        [L.rHandle * 1.04, 0.065 * S], [L.rHandle * 0.94, 0.082 * S], [0, 0.082 * S]
    ], segMed), matSteel));
    endCap.position.set(0, L.baseHandleY, 0);
    scopeGroup.add(endCap);

    const handleBarrel = markNamedPart(makeMesh('handle_barrel', makeLatheProfile([
        [0, 0.068 * S], [L.rHandle * 0.94, 0.068 * S], [L.rHandle * 0.98, 0.14 * S],
        [L.rHandle * 1.03, 0.36 * S], [L.rHandle * 0.98, 0.56 * S], [L.rHandle * 0.94, L.handleH], [0, L.handleH]
    ], segMed), matBody));
    handleBarrel.position.set(0, L.baseHandleY, 0);
    scopeGroup.add(handleBarrel);

    const gripSleeve = markNamedPart(makeMesh('handle_grip_sleeve', makeLatheProfile([
        [0, 0.15 * S], [L.rHandle * 1.05, 0.15 * S], [L.rHandle * 1.09, 0.24 * S],
        [L.rHandle * 1.10, 0.44 * S], [L.rHandle * 1.05, 0.54 * S], [0, 0.54 * S]
    ], segMed), matGrip));
    gripSleeve.position.set(0, L.baseHandleY, 0);
    scopeGroup.add(gripSleeve);

    const ribGeo = new THREE.TorusGeometry(L.rHandle * 1.09, 0.010 * S, 8, segMed);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`handle_grip_rib_${i + 1}`, ribGeo, matSteel);
        rib.rotation.x = Math.PI * 0.5;
        rib.position.set(0, L.baseHandleY + (0.24 + i * 0.11) * S, 0);
        scopeGroup.add(rib);
    }
    ribGeo.dispose();

    const clipMount = makeMesh('handle_pocket_clip_mount', makeRoundedBox(0.036 * S, 0.056 * S, 0.042 * S, 0.008 * S, 2, 2.5), matSteel);
    clipMount.position.set(-L.rHandle * 0.98, L.baseHandleY + 0.56 * S, 0);
    const clipArm = makeMesh('handle_pocket_clip_arm', makeTaperedTube([
        [-L.rHandle * 1.02, L.baseHandleY + 0.56 * S, 0],
        [-L.rHandle * 1.32, L.baseHandleY + 0.51 * S, 0],
        [-L.rHandle * 1.36, L.baseHandleY + 0.34 * S, 0],
        [-L.rHandle * 1.24, L.baseHandleY + 0.20 * S, 0]
    ], [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S], 14, 8, { profile: 'strap', aspect: 2.1, widthHint: [0, 0, 1] }), matSteel);
    const clipTip = makeMesh('handle_pocket_clip_tip', new THREE.SphereGeometry(0.018 * S, 10, 8), matBrass);
    clipTip.position.set(-L.rHandle * 1.22, L.baseHandleY + 0.195 * S, 0);
    scopeGroup.add(clipMount, clipArm, clipTip);

    const collarY = L.baseHandleY + L.handleH - 0.015 * S;
    const collarRing = markNamedPart(makeMesh('handle_bayonet_collar', makeLatheProfile([
        [0, 0], [L.rCollar * 0.96, 0], [L.rCollar * 1.05, 0.016 * S],
        [L.rCollar * 1.05, 0.072 * S], [L.rCollar * 0.92, 0.088 * S], [0, 0.088 * S]
    ], segMed), matSteel));
    collarRing.position.set(0, collarY, 0);
    scopeGroup.add(collarRing);

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rivet = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(ang) * L.rCollar * 1.03, collarY + 0.044 * S, Math.sin(ang) * L.rCollar * 1.03);
        scopeGroup.add(rivet);
    }
    rivetGeo.dispose();

    const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, collarY - 0.042 * S, 0], {
        role: 'control_dial', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 90] }
    }));
    const dialRing = makeMesh('rheostat_dial_ring', makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial * 1.04, 0.012 * S],
        [L.rDial * 1.04, 0.036 * S], [L.rDial, 0.046 * S], [0, 0.046 * S]
    ], segMed), matGrip);
    const dialTab = makeMesh('rheostat_thumb_tab', makeRoundedBox(0.036 * S, 0.034 * S, 0.042 * S, 0.008 * S, 2, 2.5), matBrass);
    dialTab.position.set(0, 0.023 * S, L.rDial * 1.04);
    const dialLed = makeMesh('rheostat_power_pip', new THREE.SphereGeometry(0.013 * S, 8, 6), matGlow, false);
    dialLed.position.set(0.055 * S, 0.023 * S, L.rDial * 0.88);
    dialPivot.add(dialRing, dialTab, dialLed);

    const neckAdapter = makeMesh('head_neck_adapter', makeLatheProfile([
        [0, 0], [L.rCollar * 0.82, 0], [L.rCollar * 0.72, L.neckH * 0.55],
        [L.rCollar * 0.86, L.neckH + 0.025 * S], [0, L.neckH + 0.025 * S]
    ], segMed), matSteel);
    neckAdapter.position.set(0, collarY + 0.070 * S, 0);
    scopeGroup.add(neckAdapter);

    const headBarrel = markNamedPart(makeMesh('otoscope_head_housing', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headRearZ], [L.rHead * 0.94, L.headRearZ], [L.rHead * 1.06, L.headRearZ + 0.03 * S],
        [L.rHead * 1.08, 0.03 * S], [L.rHead * 0.96, L.headFrontZ - 0.025 * S],
        [L.rHead * 0.84, L.headFrontZ], [0, L.headFrontZ]
    ], segMed), 0.12), matBody));
    headBarrel.rotation.x = Math.PI * 0.5;
    headBarrel.position.set(0, L.headCenterY, 0);
    scopeGroup.add(headBarrel);

    const headTopRidge = makeMesh('head_dorsal_ridge', makeRoundedBox(0.052 * S, 0.032 * S, 0.17 * S, 0.010 * S, 2, roleProfile.smoothness), matGrip);
    headTopRidge.position.set(0, L.headCenterY + L.rHead * 0.96, 0.025 * S);
    scopeGroup.add(headTopRidge);

    const insuffPort = markNamedPart(makeMesh('head_insufflation_port', makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.020 * S, 0.036 * S], [0.026 * S, 0.044 * S],
        [0.016 * S, 0.068 * S], [0.012 * S, 0.072 * S], [0, 0.072 * S]
    ], segLow), matBrass));
    insuffPort.rotation.z = -Math.PI * 0.5;
    insuffPort.position.set(L.rHead * 0.94, L.headCenterY - 0.012 * S, 0.045 * S);
    scopeGroup.add(insuffPort);

    const sidePlateL = makeMesh('head_side_plate_l', makeRoundedBox(0.024 * S, 0.076 * S, 0.125 * S, 0.008 * S, 2, 2.55), matSteel);
    sidePlateL.position.set(L.rHead * 0.98, L.headCenterY + 0.010 * S, -0.010 * S);
    const sidePlateR = makeMesh('head_side_plate_r', makeRoundedBox(0.024 * S, 0.076 * S, 0.125 * S, 0.008 * S, 2, 2.55), matSteel);
    sidePlateR.position.set(-L.rHead * 0.98, L.headCenterY + 0.010 * S, -0.010 * S);
    scopeGroup.add(sidePlateL, sidePlateR);

    const matMedBadge = makeCanvasDecal('mat_scope_med_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#182230';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.42, h * 0.18, w * 0.16, h * 0.64);
        ctx2d.fillRect(w * 0.24, h * 0.40, w * 0.52, h * 0.20);
    }, { width: 256, height: 160, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true });
    mountSurfaceDecal('head_med_badge_r', sidePlateR, matMedBadge, [0.092 * S, 0.052 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: scopeGroup });

    const specLockRing = makeMesh('speculum_lock_ring', makeLatheProfile([
        [0, 0], [L.rSpecBase * 1.18, 0], [L.rSpecBase * 1.22, 0.014 * S],
        [L.rSpecBase * 1.22, 0.036 * S], [L.rSpecBase * 1.06, 0.044 * S], [0, 0.044 * S]
    ], segMed), matSteel);
    specLockRing.rotation.x = Math.PI * 0.5;
    specLockRing.position.set(0, L.headCenterY, L.headFrontZ - 0.014 * S);
    scopeGroup.add(specLockRing);

    const specStartZ = L.headFrontZ + 0.018 * S;
    const specTipZ = specStartZ + L.specLen;
    const speculumCone = markNamedPart(makeMesh('ear_speculum_cone', makeLatheProfile([
        [0, 0], [L.rSpecBase, 0], [L.rSpecBase * 1.06, 0.022 * S],
        [L.rSpecBase * 0.88, 0.036 * S], [L.rSpecTip * 1.18, L.specLen - 0.012 * S],
        [L.rSpecTip, L.specLen], [L.rSpecTip * 0.68, L.specLen],
        [L.rSpecBase * 0.55, 0.026 * S], [0, 0.018 * S]
    ], segMed), matSpeculum));
    speculumCone.rotation.x = Math.PI * 0.5;
    speculumCone.position.set(0, L.headCenterY, specStartZ);
    scopeGroup.add(speculumCone);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, specStartZ + 0.032 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fiberRingGeo = new THREE.TorusGeometry(L.rSpecBase * 0.48, 0.010 * S, 8, segMed);
    const fiberRing = makeMesh('fiber_optic_ring', fiberRingGeo, matGlow, false);
    const condenserGeo = new THREE.SphereGeometry(L.rSpecBase * 0.34, 14, 10);
    condenserGeo.scale(1, 1, 0.42);
    const condenserLens = makeMesh('optical_condenser_lens', condenserGeo, matGlass, false);
    corePivot.add(fiberRing, condenserLens);
    fiberRingGeo.dispose();
    condenserGeo.dispose();

    const hingeX = L.rHead * 0.92;
    const hingeY = L.headCenterY;
    const hingeZ = L.headRearZ - 0.008 * S;
    const lensPivot = markNamedPart(mountPivotAtLocal('lens_pivot', animGroup, [hingeX, hingeY, hingeZ], {
        role: 'magnifying_lens', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 90] }
    }));
    const lensOffset = makeOffsetGroup(lensPivot, 'lens_offset', { rot: [0, 0, THREE.MathUtils.degToRad(lensSwingDeg)] });

    const hingeKnuckle = makeMesh('lens_hinge_knuckle', makeLatheProfile([
        [0, -0.020 * S], [0.022 * S, -0.020 * S], [0.024 * S, 0.020 * S], [0, 0.020 * S]
    ], 12), matBrass);
    hingeKnuckle.rotation.x = Math.PI * 0.5;
    lensOffset.add(hingeKnuckle);

    const lensBezelGeo = new THREE.TorusGeometry(L.rLens, 0.015 * S, 10, segMed);
    const lensBezel = markNamedPart(makeMesh('magnifying_lens_bezel', lensBezelGeo, matSteel));
    lensBezel.position.set(-hingeX, 0, -0.012 * S);
    const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.90, 16, 12);
    lensGlassGeo.scale(1, 1, 0.24);
    const lensGlass = markNamedPart(makeMesh('magnifying_lens_glass', lensGlassGeo, matGlass, false));
    lensGlass.position.set(-hingeX, 0, -0.014 * S);
    const lensTab = makeMesh('magnifying_lens_tab', makeRoundedBox(0.036 * S, 0.028 * S, 0.026 * S, 0.008 * S, 2, 2.5), matBrass);
    lensTab.position.set(-hingeX - L.rLens - 0.012 * S, 0, -0.012 * S);
    lensOffset.add(lensBezel, lensGlass, lensTab);
    lensBezelGeo.dispose();
    lensGlassGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.headCenterY + L.rHead + 0.14 * S, 0.02 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.baseHandleY + L.handleH * 0.5, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('muzzle_fx', animGroup, [0, L.headCenterY, specTipZ + 0.005 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(scopeGroup, { name: 'col_otoscope_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}