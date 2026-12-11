// Asset: windup_tin_robot | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Retro Windup Tin Robot with Articulated Biped Rig, Litho-Tin Chest Gauge & Rotary Brass Windup Key
export const meta = {
    id: 'windup_tin_robot',
    name: 'Windup Tin Robot',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'rotary_windup_key'],
    sceneTags: ['character', 'robot', 'tin_toy', 'retro', 'clockwork', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_cobalt', options: ['classic_cobalt', 'crimson_atomic', 'mint_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'spring_antenna', options: ['spring_antenna', 'twin_radar', 'dome_beacon'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cobalt', values: { colorway: 'classic_cobalt', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'spring_antenna', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Tin Mini', values: { colorway: 'mint_vintage', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'dome_beacon', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Clockwork Titan', values: { colorway: 'crimson_atomic', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'twin_radar', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Atomic Night Glow', values: { colorway: 'classic_cobalt', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'dome_beacon', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scout Radar Bot', values: { colorway: 'mint_vintage', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'twin_radar', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_raygun_blaster', 'clockwork_windup_crate', 'tin_rocket_backpack', 'vintage_toy_workbench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        makeVinylHead, makeHelmetShell, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_cobalt', 'crimson_atomic', 'mint_vintage'], 'classic_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['spring_antenna', 'twin_radar', 'dome_beacon'], 'spring_antenna');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        classic_cobalt: { primary: '#2F6FD6', accent: '#C93B4B', brass: '#D4A24C', steel: '#B8C4D0', rubber: '#333A44', leather: '#5A3A22', glow: '#FF9E2C' },
        crimson_atomic: { primary: '#C93B4B', accent: '#E6C24C', brass: '#D4A24C', steel: '#C2CDD8', rubber: '#2D323B', leather: '#4B3222', glow: '#00E5FF' },
        mint_vintage: { primary: '#4BA38A', accent: '#D86C4A', brass: '#D8AC58', steel: '#B8C4D0', rubber: '#363E47', leather: '#664329', glow: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rDial: 0.056 * S,
        keyShaftLen: 0.105 * S,
        rKeyLoop: (pauldronsTier >= 3 ? 0.068 : 0.056) * S
    });

    const matTinPrimary = makeMat('mat_tin_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.30, metalness: 0.50,
        hdrMetalness: 0.82, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14, microKind: 'panel_lines'
    });
    const matTinAccent = makeMat('mat_tin_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.48,
        hdrMetalness: 0.78, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.16
    });
    const matDarkRubber = makeMat('mat_dark_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_strap_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_clockwork_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSteel = makeMat('mat_brushed_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#9FE4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_atomic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_chest_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#FFF4DC';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.18, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#2B303A';
        ctx.lineWidth = w * 0.018;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
            ctx.stroke();
        }
        ctx.fillStyle = '#2B303A';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPARK', cx, cy + rad * 0.44, w * 0.58);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.12, cy + rad * 0.08);
        ctx.lineTo(cx + rad * 0.54, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.36, metalness: 0.08,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFE4A0', nightEmissiveIntensity: 0.65
    });

    const matSerialDecal = makeCanvasDecal('mat_serial_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B303A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF4DC';
        ctx.font = `bold ${Math.round(h * 0.36)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIN-74X', w * 0.5, h * 0.44, w * 0.80);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillText('WINDUP CO.', w * 0.5, h * 0.76, w * 0.80);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tin_primary) matByName.mat_tin_primary.color.set(p.primary);
        if (matByName.mat_tin_accent) matByName.mat_tin_accent.color.set(p.accent);
        if (matByName.mat_clockwork_brass) matByName.mat_clockwork_brass.color.set(p.brass);
        if (matByName.mat_brushed_steel) matByName.mat_brushed_steel.color.set(p.steel);
        if (matByName.mat_dark_rubber) matByName.mat_dark_rubber.color.set(p.rubber);
        if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
        if (matByName.mat_atomic_glow) {
            matByName.mat_atomic_glow.color.set(g);
            setDayEmissive(matByName.mat_atomic_glow, g, 0.30);
            setNightEmissive(matByName.mat_atomic_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTinAccent);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hipCap = makeMesh(`hip_rivet_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.022 * S, 10), matBrass);
        hipCap.rotation.z = Math.PI * 0.5;
        hipCap.position.set(sgn * (pelvisW * 0.5 + 0.002 * S), 0.03 * S, 0);
        trunk.hipsPivot.add(hipCap);
    }

    const torsoMesh = markNamedPart(makeMesh('robot_torso_chassis', torsoSpec.makeTorsoGeo(), matTinPrimary));
    trunk.torsoPivot.add(torsoMesh);

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S
    });
    const chestPlate = markNamedPart(makeMesh('robot_chest_plate', chestPlateGeo, matTinAccent));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(makeMesh('robot_waist_gasket', beltGeo, matDarkRubber));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.026 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('robot_waist_clasp', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // Diagonal leather utility bandolier + asymmetric right-hip brass oil canister
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.34, L.torsoH * 0.88, -0.02 * S],
        [L.torsoW * 0.40, 0.10 * S, 0.02 * S],
        { inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('robot_bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.46, 0.012 * S);
    const oilCanGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.008 * S], [0.030 * S, 0.068 * S],
        [0.018 * S, 0.082 * S], [0.010 * S, 0.098 * S], [0, 0.102 * S]
    ], 14);
    const oilCan = markNamedPart(makeMesh('hip_oil_canister_r', oilCanGeo, matBrass));
    oilCan.position.set(pouchPos[0] - 0.010 * S, pouchPos[1] - 0.045 * S, pouchPos[2]);
    trunk.torsoPivot.add(oilCan);
    oilCanGeo.dispose();

    // Front lithographed tin chest pressure gauge + lens + asymmetric toggle panel
    const gaugeY = L.torsoH * 0.67;
    const gaugeFront = torsoSpec.evalOuterSurfaceAt(gaugeY, 0, 0.003 * S);
    const bezelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rDial + 0.014 * S, -0.016 * S], [L.rDial + 0.014 * S, 0.018 * S],
        [L.rDial + 0.004 * S, 0.026 * S], [L.rDial - 0.002 * S, 0.018 * S], [0, 0.014 * S]
    ], 22);
    const gaugeBezel = markNamedPart(makeMesh('chest_gauge_bezel', bezelGeo, matBrass));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(0, trunk.toUpperTorsoY(gaugeY), gaugeFront[2]);
    trunk.upperTorsoHost.add(gaugeBezel);
    bezelGeo.dispose();

    const dialBack = makeMesh('chest_gauge_backing', new THREE.CylinderGeometry(L.rDial, L.rDial, 0.008 * S, 20), matSteel);
    dialBack.rotation.x = Math.PI * 0.5;
    dialBack.position.set(0, trunk.toUpperTorsoY(gaugeY), gaugeFront[2] + 0.015 * S);
    trunk.upperTorsoHost.add(dialBack);

    mountSurfaceDecal('chest_gauge_decal', dialBack, matGaugeDecal, [L.rDial * 1.80, L.rDial * 1.80], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const lensGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rDial * 0.62, 0.005 * S], [L.rDial * 0.96, 0.0], [L.rDial * 0.96, -0.002 * S], [0, 0.003 * S]
    ], 18);
    const gaugeLens = makeMesh('chest_gauge_lens', lensGeo, matGlass, false);
    gaugeLens.rotation.x = Math.PI * 0.5;
    gaugeLens.position.set(0, trunk.toUpperTorsoY(gaugeY), gaugeFront[2] + 0.028 * S);
    trunk.upperTorsoHost.add(gaugeLens);
    lensGeo.dispose();

    const ledPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.52, 0.004 * S);
    const chestLed = makeMesh('chest_status_led_l', new THREE.SphereGeometry(0.015 * S, 12, 10), matGlow, false);
    chestLed.position.set(ledPos[0], trunk.toUpperTorsoY(ledPos[1]), ledPos[2]);
    trunk.upperTorsoHost.add(chestLed);

    for (const [idx, yFrac] of [0.64, 0.56].entries()) {
        const swPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, 0.56, 0.002 * S);
        const swBase = makeMesh(`chest_toggle_${idx}`, new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.022 * S, 8), matSteel);
        swBase.rotation.set(Math.PI * 0.42, 0, -0.35);
        swBase.position.set(swPos[0], trunk.toUpperTorsoY(swPos[1]), swPos[2]);
        trunk.upperTorsoHost.add(swBase);
    }

    if (pauldronsTier >= 3) {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.72, 0.036 * S, 0.030 * S, 0.010 * S, 2, 2.4), 0.12);
        const bumperPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, 0, 0.010 * S);
        const bumper = makeMesh('chest_bumper_guard', bumperGeo, matSteel);
        bumper.position.set(0, trunk.toUpperTorsoY(bumperPos[1]), bumperPos[2]);
        trunk.upperTorsoHost.add(bumper);
        bumperGeo.dispose();
    }

    // Back clockwork gearbox housing + exposed spur gear + rotating brass windup key
    const backY = L.torsoH * 0.58;
    const backSurf = torsoSpec.evalOuterSurfaceAt(backY, Math.PI, 0.002 * S);
    const gearboxGeo = makeRecessedPanel(0.18 * S, 0.21 * S, 0.044 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
    const gearbox = markNamedPart(makeMesh('back_clockwork_gearbox', gearboxGeo, matSteel));
    gearbox.position.set(0, trunk.toUpperTorsoY(backY), backSurf[2] - 0.014 * S);
    trunk.upperTorsoHost.add(gearbox);
    gearboxGeo.dispose();

    const plateHost = makeMesh('back_serial_plate_host', makeRoundedBox(0.11 * S, 0.050 * S, 0.012 * S, 0.004 * S, 2, 2.4), matBrass);
    plateHost.position.set(0, trunk.toUpperTorsoY(backY - 0.068 * S), backSurf[2] - 0.036 * S);
    trunk.upperTorsoHost.add(plateHost);
    mountSurfaceDecal('back_serial_decal', plateHost, matSerialDecal, [0.096 * S, 0.042 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    if (pauldronsTier >= 2) {
        const gearGeo = makeBeveledExtrude(makeCogPoints(10, 0.044 * S, 0.033 * S, 0.44), 0.014 * S, 0.003 * S, { axis: 'z' });
        const dorsalGear = markNamedPart(makeMesh('back_spur_gear', gearGeo, matBrass));
        dorsalGear.position.set(0.068 * S, trunk.toUpperTorsoY(backY + 0.068 * S), backSurf[2] - 0.022 * S);
        trunk.upperTorsoHost.add(dorsalGear);
        gearGeo.dispose();
    }

    const escGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.034 * S, 0.016 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const keyCollar = makeMesh('windup_key_escutcheon', escGeo, matBrass);
    keyCollar.rotation.x = -Math.PI * 0.5;
    keyCollar.position.set(0, trunk.toUpperTorsoY(backY + 0.012 * S), backSurf[2] - 0.024 * S);
    trunk.upperTorsoHost.add(keyCollar);
    escGeo.dispose();

    const windupKeyPivot = mountPivotAtLocal(
        'windup_key_pivot',
        trunk.upperTorsoHost,
        [0, trunk.toUpperTorsoY(backY + 0.012 * S), backSurf[2] - 0.038 * S],
        {
            role: 'rotary_key', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z' }
        }
    );

    const keyShaftGeo = makeLatheProfile([
        [0, -0.028 * S], [0.013 * S, -0.028 * S], [0.013 * S, L.keyShaftLen * 0.80],
        [0.020 * S, L.keyShaftLen * 0.88], [0.018 * S, L.keyShaftLen], [0, L.keyShaftLen]
    ], 14);
    const keyShaft = markNamedPart(makeMesh('windup_key_shaft', keyShaftGeo, matBrass));
    keyShaft.rotation.x = -Math.PI * 0.5;
    windupKeyPivot.add(keyShaft);
    keyShaftGeo.dispose();

    const keyBoss = makeMesh('windup_key_boss', makeRoundedBox(0.044 * S, 0.042 * S, 0.026 * S, 0.010 * S, 2, 2.4), matBrass);
    keyBoss.position.set(0, 0, -L.keyShaftLen);
    windupKeyPivot.add(keyBoss);

    for (const sgn of [-1, 1]) {
        const bowPts = [
            [sgn * 0.012 * S, 0.010 * S, -L.keyShaftLen],
            [sgn * (L.rKeyLoop * 0.95), L.rKeyLoop * 0.86, -L.keyShaftLen - 0.018 * S],
            [sgn * (L.rKeyLoop * 1.65), 0.0, -L.keyShaftLen - 0.026 * S],
            [sgn * (L.rKeyLoop * 0.95), -L.rKeyLoop * 0.86, -L.keyShaftLen - 0.018 * S],
            [sgn * 0.012 * S, -0.010 * S, -L.keyShaftLen]
        ];
        const bowGeo = makeTaperedTube(bowPts, 0.012 * S, 22, 10, { closed: true });
        const bowMesh = markNamedPart(makeMesh(`windup_key_bow_${sgn > 0 ? 'l' : 'r'}`, bowGeo, matBrass));
        windupKeyPivot.add(bowMesh);
        bowGeo.dispose();
    }

    // Ribbed accordion neck + brass collar ring
    const neckGeo = makeLatheProfile([
        [0, -0.055 * S], [0.062 * S, -0.055 * S], [0.064 * S, -0.032 * S],
        [0.052 * S, -0.015 * S], [0.062 * S, 0.002 * S], [0.052 * S, 0.020 * S],
        [0.062 * S, 0.038 * S], [0.056 * S, 0.055 * S], [0, 0.055 * S]
    ], 16);
    const neckMesh = makeMesh('neck_column', neckGeo, matDarkRubber);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.076 * S, 0], [0.080 * S, 0.014 * S], [0.072 * S, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const collarRing = makeMesh('neck_brass_collar', collarGeo, matBrass);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarGeo.dispose();

    // Vinyl-chibi tin robot head + open-face enamel shell + glowing eyes + vocoder mouth
    const headMesh = markNamedPart(makeMesh('robot_head', makeVinylHead(L.headH, 20), matTinPrimary));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const helmGeo = makeHelmetShell(L.headH, {
        style: 'open_face', expand: 0.045, wallThick: 0.013 * S,
        faceOpenHalfWDeg: 58, faceTopElevDeg: 26, faceBotElevDeg: -38
    });
    const helmMesh = markNamedPart(makeMesh('robot_head_cowl', helmGeo, matTinAccent));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.primary, skinMat: matTinPrimary
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.20
        });
        const rimPt = evalVinylHeadPoint(L.headH, sgn * 22, -3, 0.002 * S);
        const eyeRim = makeMesh(`eye_bezel_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rEye * 1.08, 0.007 * S, 8, 18), matBrass);
        eyeRim.position.set(rimPt[0], L.headH * 0.46 + rimPt[1], rimPt[2]);
        eyeRim.rotation.y = sgn * 0.36;
        trunk.headPivot.add(eyeRim);
    }

    buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matTinPrimary, vocoderFrame: matSteel, vocoderGlow: matGlow },
        { headH: L.headH, noseStyle: 'none', mouthStyle: 'visor_vocoder', accentColor: glowHex }
    );

    // Vintage radio ear dials on ±X
    for (const sgn of [-1, 1]) {
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.008 * S);
        const earGeo = makeLatheProfile([
            [0, -0.012 * S], [0.044 * S, -0.012 * S], [0.046 * S, 0.010 * S],
            [0.032 * S, 0.018 * S], [0.030 * S, 0.034 * S], [0.016 * S, 0.040 * S], [0, 0.040 * S]
        ], 16);
        const earHub = markNamedPart(makeMesh(`ear_dial_${sgn > 0 ? 'l' : 'r'}`, earGeo, matBrass));
        earHub.rotation.z = -sgn * Math.PI * 0.5;
        earHub.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earHub);
        earGeo.dispose();
    }

    // Headgear structure variants
    if (headgearStyle === 'spring_antenna') {
        const finGeo = makeBeveledExtrude([
            [-0.085 * S, 0], [-0.045 * S, 0.056 * S], [0.052 * S, 0.046 * S], [0.088 * S, 0]
        ], 0.016 * S, 0.004 * S, { axis: 'x' });
        const finMesh = markNamedPart(makeMesh('head_crest_fin', finGeo, matBrass));
        finMesh.position.set(0, L.headH * 0.92, -0.010 * S);
        trunk.headPivot.add(finMesh);
        finGeo.dispose();

        const antBasePt = evalVinylHeadPoint(L.headH, 38, 66, 0.004 * S);
        const coilPts = [];
        for (let i = 0; i <= 18; i++) {
            const t = i / 18;
            const ang = t * Math.PI * 5.0;
            const rCoil = (0.018 - t * 0.010) * S;
            coilPts.push([
                antBasePt[0] + Math.cos(ang) * rCoil + t * 0.025 * S,
                L.headH * 0.46 + antBasePt[1] - 0.008 * S + t * 0.14 * S,
                antBasePt[2] + Math.sin(ang) * rCoil
            ]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.005 * S, 24, 8);
        trunk.headPivot.add(markNamedPart(makeMesh('head_spring_antenna', coilGeo, matSteel)));
        coilGeo.dispose();
        const tipPt = coilPts[coilPts.length - 1];
        const antOrb = makeMesh('head_antenna_orb', new THREE.SphereGeometry(0.022 * S, 12, 10), matGlow, false);
        antOrb.position.set(tipPt[0], tipPt[1] + 0.012 * S, tipPt[2]);
        trunk.headPivot.add(antOrb);
    } else if (headgearStyle === 'twin_radar') {
        for (const sgn of [-1, 1]) {
            const rPt = evalVinylHeadPoint(L.headH, sgn * 56, 64, 0.004 * S);
            const dishGeo = makeLatheProfile([
                [0, -0.014 * S], [0.012 * S, -0.014 * S], [0.012 * S, 0.022 * S],
                [0.048 * S, 0.048 * S], [0.042 * S, 0.052 * S], [0.010 * S, 0.030 * S], [0, 0.030 * S]
            ], 16);
            const dish = markNamedPart(makeMesh(`head_radar_dish_${sgn > 0 ? 'l' : 'r'}`, dishGeo, matBrass));
            dish.position.set(rPt[0], L.headH * 0.46 + rPt[1], rPt[2]);
            dish.rotation.set(0.32, 0, -sgn * 0.48);
            trunk.headPivot.add(dish);
            dishGeo.dispose();
            const emitter = makeMesh(`head_radar_tip_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.012 * S, 10, 8), matGlow, false);
            emitter.position.set(rPt[0] + sgn * 0.024 * S, L.headH * 0.46 + rPt[1] + 0.048 * S, rPt[2] + 0.018 * S);
            trunk.headPivot.add(emitter);
        }
    } else {
        const baseGeo = makeLatheProfile([
            [0, -0.015 * S], [0.056 * S, -0.015 * S], [0.056 * S, 0.014 * S], [0.046 * S, 0.020 * S], [0, 0.020 * S]
        ], 18);
        const beaconBase = markNamedPart(makeMesh('head_beacon_base', baseGeo, matBrass));
        beaconBase.position.set(0, L.headH * 0.93, 0);
        trunk.headPivot.add(beaconBase);
        baseGeo.dispose();

        const coreBulb = makeMesh('head_beacon_core', new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.052 * S, 12), matGlow, false);
        coreBulb.position.set(0, L.headH * 0.93 + 0.044 * S, 0);
        trunk.headPivot.add(coreBulb);

        const domeGeo = makeLatheProfile([
            [0, 0.088 * S], [0.028 * S, 0.082 * S], [0.044 * S, 0.058 * S], [0.045 * S, 0.016 * S], [0, 0.016 * S]
        ], 18);
        const beaconDome = markNamedPart(makeMesh('head_beacon_dome', domeGeo, matGlass, false));
        beaconDome.position.set(0, L.headH * 0.93, 0);
        trunk.headPivot.add(beaconDome);
        domeGeo.dispose();
    }

    // Skinned arms, enameled cuffs, articulated pauldrons & vinyl mitten hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matDarkRubber, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.82, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_sleeve_${side}`, upperCuffGeo, matTinPrimary));
        upperCuffGeo.dispose();

        const lowerCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`arm_gauntlet_${side}`, lowerCuffGeo, matTinAccent));
        lowerCuffGeo.dispose();

        if (pauldronsTier >= 3) {
            const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.12 * S, 0.086 * S, 0.008 * S, 2, 2.4), 0.12);
            const shield = makeMesh(`forearm_guard_${side}`, shieldGeo, matBrass);
            shield.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.48, 0);
            arm.lowerAttachFrame.add(shield);
            shieldGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSteel, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matTinAccent));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRivet = makeMesh(`pauldron_rivet_${side}`, new THREE.SphereGeometry(0.015 * S, 10, 8), matBrass);
            pRivet.position.set(sgn * (pW * 0.46), 0.044 * S, 0);
            pPivot.add(pRivet);
        }
    }

    // Skinned legs, tin thigh casings, knee rivets & chunky toy boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkRubber, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_casing_${side}`, thighGeo, matTinPrimary));
        thighGeo.dispose();

        const kneeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.028 * S, 0.012 * S, 2, 2.4), 0.12);
        const kneeCap = makeMesh(`knee_cap_${side}`, kneeCapGeo, matBrass);
        kneeCap.position.set(0, -0.015 * S, 0.060 * S);
        leg.lowerAttachFrame.add(kneeCap);
        kneeCapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side, footPivot ?? leg.lowerAttachFrame,
            { leather: matTinAccent, sole: matDarkRubber, hardware: matBrass },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_robot_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}