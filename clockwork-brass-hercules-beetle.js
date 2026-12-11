// Asset: clockwork_brass_hercules_beetle | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Rig: quadruped_creature (6-leg hexapod arthropod) | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'clockwork_brass_hercules_beetle',
    name: 'Clockwork Brass Hercules Beetle',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'clockwork_automaton', 'articulated_elytra'],
    sceneTags: ['beetle', 'hercules', 'clockwork', 'brass', 'steampunk', 'insect', 'automaton', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'burnished_brass', options: ['burnished_brass', 'verdigris_bronze', 'obsidian_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.35, step: 0.05 },
        elytraOpen: { type: 'number', group: 'structure', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        hasWindupKey: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Burnished Automaton', values: { colorway: 'burnished_brass', accentColor: '', hornLength: 1.0, elytraOpen: 0.15, hasWindupKey: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Scarab', values: { colorway: 'burnished_brass', accentColor: '', hornLength: 0.75, elytraOpen: 0.0, hasWindupKey: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Flight', values: { colorway: 'obsidian_gilt', accentColor: '', hornLength: 1.35, elytraOpen: 0.85, hasWindupKey: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Aether Lantern', values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', hornLength: 1.05, elytraOpen: 0.45, hasWindupKey: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spread-Wing Gilt', values: { colorway: 'obsidian_gilt', accentColor: '#FF9E2C', hornLength: 1.25, elytraOpen: 0.95, hasWindupKey: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['clockwork_stag_beetle', 'brass_mechanical_mantis', 'steampunk_amber_firefly', 'artisan_watchmaker_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildMechanicalLeg, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['burnished_brass', 'verdigris_bronze', 'obsidian_gilt'], 'burnished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornLength = clamp(options.hornLength, 0.70, 1.35, 1.0);
    const elytraOpen = clamp(options.elytraOpen, 0.0, 1.0, 0.15);
    const hasWindupKey = options.hasWindupKey !== undefined ? Boolean(options.hasWindupKey) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hornLength, elytraOpen, hasWindupKey, nightMode, scale: S });

    const PALETTES = {
        burnished_brass: {
            brass: '#D4A24C', elytra: '#9E5A38', iron: '#3A414A', steel: '#B8C4D0',
            leather: '#5A3A22', wingGlass: '#E8C57B', glow: '#FF9E2C', decalBg: '#2A2218'
        },
        verdigris_bronze: {
            brass: '#8E7B58', elytra: '#448274', iron: '#313842', steel: '#C2CDD6',
            leather: '#4B3A2C', wingGlass: '#8FD3F4', glow: '#00E5FF', decalBg: '#1B2D2C'
        },
        obsidian_gilt: {
            brass: '#2E3440', elytra: '#9A3342', iron: '#22262E', steel: '#E4B852',
            leather: '#462D24', wingGlass: '#F2B880', glow: '#FF3B6B', decalBg: '#1D1820'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.burnished_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornLength,
        elytraOpen,
        hasWindupKey: hasWindupKey ? 1 : 0,
        hipY: 0.145 * S,
        torsoLen: 0.34 * S,
        halfL: 0.17 * S,
        chestRx: 0.118 * S,
        chestRy: 0.076 * S,
        pronotumZ: 0.115 * S,
        pronotumY: 0.036 * S,
        pronotumRx: 0.112 * S,
        pronotumRy: 0.074 * S,
        pronotumRz: 0.088 * S,
        headZ: 0.192 * S,
        headY: 0.008 * S,
        headLen: 0.092 * S,
        craniumW: 0.104 * S,
        craniumH: 0.078 * S,
        elytraHingeZ: 0.056 * S,
        elytraHingeY: 0.072 * S,
        elytraLen: 0.245 * S,
        elytraW: 0.122 * S,
        upperHornLen: 0.255 * S * hornLength,
        lowerHornLen: 0.185 * S * hornLength,
        frontZ: 0.102 * S,
        midZ: -0.008 * S,
        rearZ: -0.112 * S,
        footPadH: 0.022 * S
    });

    const matBrass = makeMat('mat_beetle_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', aoMode: 'warm'
    });
    const matElytra = makeMat('mat_beetle_elytra', 'secondary_trim', {
        color: pal.elytra, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines', aoMode: 'warm'
    });
    const matIron = makeMat('mat_beetle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.48, metalness: 0.54, hdrMetalness: 0.80,
        microKind: 'metal', aoMode: 'cool'
    });
    const matSteel = makeMat('mat_beetle_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90,
        microKind: 'metal', aoMode: 'cool'
    });
    const matLeather = makeMat('mat_beetle_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matWingGlass = makeMat('mat_beetle_wing', 'glass_clear', {
        color: pal.wingGlass, roughness: 0.14, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_beetle_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_beetle_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#F6ECD8';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A2E20';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = rad * (i % 3 === 0 ? 0.66 : 0.78);
            const r1 = rad * 0.92;
            ctx.strokeStyle = i >= 9 ? '#C93B4B' : '#2C2620';
            ctx.lineWidth = i % 3 === 0 ? w * 0.032 : w * 0.018;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#2C2620';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.48, rad * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.20, metalness: 0.08 });

    const matFiligreeDecal = makeCanvasDecal('mat_beetle_filigree', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2D28B';
        ctx.lineWidth = w * 0.035;
        ctx.strokeRect(w * 0.12, h * 0.10, w * 0.76, h * 0.80);
        ctx.lineWidth = w * 0.018;
        ctx.strokeRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2D28B';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('MK-IV', w * 0.5, h * 0.76, w * 0.58);
    }, { size: 256, transparent: true, alphaTest: 0.2, roughness: 0.28, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_brass) matByName.mat_beetle_brass.color.set(p.brass);
        if (matByName.mat_beetle_elytra) matByName.mat_beetle_elytra.color.set(p.elytra);
        if (matByName.mat_beetle_iron) matByName.mat_beetle_iron.color.set(p.iron);
        if (matByName.mat_beetle_steel) matByName.mat_beetle_steel.color.set(p.steel);
        if (matByName.mat_beetle_leather) matByName.mat_beetle_leather.color.set(p.leather);
        if (matByName.mat_beetle_wing) matByName.mat_beetle_wing.color.set(p.wingGlass);
        if (matByName.mat_beetle_core) {
            matByName.mat_beetle_core.color.set(g);
            setDayEmissive(matByName.mat_beetle_core, g, 0.42);
            setNightEmissive(matByName.mat_beetle_core, g, 1.65);
        }
    });

    // ---- 1. Primary Structural Root & Clockwork Chassis ----
    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.86, 0.014 * S, {
        dorsalRidge: 0.03, sternalKeel: 0.05, bellyFlat: 0.18
    });
    const chassisGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 });
    const chassisMesh = markNamedPart(makeMesh('beetle_chassis', chassisGeo, matIron));
    bodyPivot.add(chassisMesh);
    chassisGeo.dispose();

    const sMid = torsoSpec.evalAtZ(-0.02 * S);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.78);

    // Ventral brass sternite plates (segmented belly armor)
    const sterniteGeo = makeCurvedPatch(sMid.rx * 1.32, 0.052 * S, 0.008 * S, 1 / (sMid.rx * 1.15), 0, { segX: 6, segY: 2, oval: 0.65 });
    for (let i = 0; i < 4; i++) {
        const zPlate = (0.045 - i * 0.058) * S;
        const sP = torsoSpec.evalAtZ(zPlate);
        const plate = makeMesh(`beetle_sternite_${i}`, sterniteGeo, i % 2 === 0 ? matBrass : matLeather);
        plate.rotation.x = Math.PI * 0.5;
        plate.scale.set(sP.rx / sMid.rx, 1, 1);
        plate.position.set(0, sP.botY + 0.003 * S, zPlate);
        bodyPivot.add(plate);
    }
    sterniteGeo.dispose();

    // Recessed dorsal clockwork engine deck & glowing mainspring core
    const engineDeckGeo = makeRoundedBox(L.chestRx * 1.24, 0.024 * S, L.torsoLen * 0.56, 0.008 * S, 2, 2.2);
    const engineDeck = makeMesh('clockwork_engine_deck', engineDeckGeo, matIron);
    engineDeck.position.set(0, sMid.topY - 0.008 * S, -0.045 * S);
    bodyPivot.add(engineDeck);
    engineDeckGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, sMid.topY + 0.012 * S, -0.048 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));
    const coreCrystalGeo = makeLatheProfile([
        [0, -0.014 * S], [0.022 * S, -0.010 * S], [0.028 * S, 0.002 * S],
        [0.018 * S, 0.018 * S], [0, 0.022 * S]
    ], 10);
    corePivot.add(makeMesh('mainspring_aether_core', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    const coreCagePts = makeCogPoints(10, 0.042 * S, 0.032 * S, 0.48);
    const coreCageGeo = makeBeveledExtrude(coreCagePts, 0.010 * S, 0.002 * S, { axis: 'y' });
    corePivot.add(makeMesh('mainspring_crown_gear', coreCageGeo, matSteel));
    coreCageGeo.dispose();

    // Internal meshed gears visible beneath elytra
    const innerCogPts = makeCogPoints(12, 0.036 * S, 0.027 * S, 0.45);
    const innerCogGeo = makeBeveledExtrude(innerCogPts, 0.008 * S, 0.002 * S, { axis: 'y' });
    for (const [idx, gx, gz] of [[0, 0.046 * S, -0.095 * S], [1, -0.046 * S, -0.095 * S], [2, 0, -0.132 * S]]) {
        const gMesh = makeMesh(`internal_gear_${idx}`, innerCogGeo, idx === 2 ? matBrass : matSteel);
        gMesh.position.set(gx, sMid.topY + 0.008 * S, gz);
        bodyPivot.add(gMesh);
    }
    innerCogGeo.dispose();

    // Copper steam conduits along upper flanks
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pipeGeo = makeTaperedTube([
            [sgn * 0.088 * S, 0.018 * S, 0.055 * S],
            [sgn * 0.112 * S, 0.008 * S, -0.035 * S],
            [sgn * 0.082 * S, 0.004 * S, -0.125 * S]
        ], [0.009 * S, 0.008 * S, 0.007 * S], 12, 8);
        bodyPivot.add(makeMesh(`flank_conduit_${side}`, pipeGeo, matBrass));
        pipeGeo.dispose();
    }

    // Rear pygidium tail cap + twin exhaust vents (back_34 detail)
    const rearCapGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.45, scaleY: 0.82, scaleZ: 0.72 });
    const rearCap = makeMesh('abdomen_pygidium', rearCapGeo, matBrass);
    rearCap.position.set(0, sRear.cy - 0.006 * S, -L.halfL + 0.012 * S);
    bodyPivot.add(rearCap);
    rearCapGeo.dispose();

    const ventGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.018 * S], [0.012 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const vent = makeMesh(`rear_exhaust_${side}`, ventGeo, matSteel);
        vent.rotation.x = -Math.PI * 0.42;
        vent.rotation.z = -sgn * 0.22;
        vent.position.set(sgn * 0.044 * S, sRear.cy + 0.016 * S, -L.halfL + 0.016 * S);
        bodyPivot.add(vent);
    }
    ventGeo.dispose();

    // ---- 2. Sculpted Brass Pronotum Shield & Iconic Upper Hercules Horn ----
    const pronotumGeo = makeSmoothBlob(1.0, {
        wSeg: 16, hSeg: 12, amp: 0.018,
        scaleX: L.pronotumRx, scaleY: L.pronotumRy, scaleZ: L.pronotumRz
    });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum', pronotumGeo, matBrass));
    pronotumMesh.position.set(0, L.pronotumY, L.pronotumZ);
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    // Raised riveted brass collar along the pronotum-elytra seam
    const collarPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.48 + (i / 10) * Math.PI * 0.96;
        collarPts.push([
            Math.sin(a) * L.pronotumRx * 0.98,
            L.pronotumY + Math.cos(a) * L.pronotumRy * 0.92,
            L.elytraHingeZ + 0.008 * S - Math.abs(Math.sin(a)) * 0.018 * S
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.011 * S, 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('pronotum_seam_collar', collarGeo, matSteel));
    collarGeo.dispose();

    // Decorative rivets across the pronotum brow
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [idx, ang] of [-0.95, -0.48, 0.48, 0.95].entries()) {
        const rv = makeMesh(`pronotum_rivet_${idx}`, rivetGeo, matSteel);
        rv.position.set(
            Math.sin(ang) * L.pronotumRx * 0.92,
            L.pronotumY + Math.cos(ang) * L.pronotumRy * 0.78,
            L.pronotumZ + 0.036 * S
        );
        bodyPivot.add(rv);
    }
    rivetGeo.dispose();

    // Iconic Upper Thoracic Horn (curves forward and gently downward with ventral serration teeth)
    const uHornPts = [
        [0, L.pronotumY + L.pronotumRy * 0.55, L.pronotumZ + 0.015 * S],
        [0, L.pronotumY + L.pronotumRy * 0.76, L.pronotumZ + L.upperHornLen * 0.34],
        [0, L.pronotumY + L.pronotumRy * 0.62, L.pronotumZ + L.upperHornLen * 0.72],
        [0, L.pronotumY + L.pronotumRy * 0.30, L.pronotumZ + L.upperHornLen * 1.02]
    ];
    const uHornGeo = makeTaperedTube(uHornPts, [0.032 * S, 0.022 * S, 0.014 * S, 0.006 * S], 18, 10, {
        profile: 'd_trim', aspect: 1.18, normalHint: [0, 1, 0]
    });
    const upperHornMesh = markNamedPart(makeMesh('hercules_upper_horn', uHornGeo, matBrass));
    bodyPivot.add(upperHornMesh);
    uHornGeo.dispose();

    // Copper ferrule band + ventral grasping teeth on the upper horn
    const ferruleGeo = makeLatheProfile([
        [0, -0.012 * S], [0.033 * S, -0.012 * S], [0.036 * S, 0], [0.029 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const uFerrule = makeMesh('upper_horn_ferrule', ferruleGeo, matElytra);
    uFerrule.rotation.x = Math.PI * 0.44;
    uFerrule.position.set(0, L.pronotumY + L.pronotumRy * 0.68, L.pronotumZ + L.upperHornLen * 0.20);
    bodyPivot.add(uFerrule);
    ferruleGeo.dispose();

    const toothGeo = makeBeveledExtrude([[0, 0], [0.018 * S, 0], [0.007 * S, -0.020 * S]], 0.010 * S, 0.002 * S, { axis: 'x' });
    for (const [idx, frac] of [0.46, 0.68].entries()) {
        const tooth = makeMesh(`upper_horn_tooth_${idx}`, toothGeo, matSteel);
        tooth.position.set(
            0,
            L.pronotumY + L.pronotumRy * (0.68 - frac * 0.24),
            L.pronotumZ + L.upperHornLen * frac
        );
        bodyPivot.add(tooth);
    }
    toothGeo.dispose();

    // ---- 3. Hero Asymmetry: Exposed Side Escapement Gear + Optional Wind-Up Key & Pressure Gauge ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_dorsal_pivot', bodyPivot, [-L.pronotumRx * 0.94, L.pronotumY + 0.008 * S, L.pronotumZ - 0.012 * S], {
        role: 'escapement_gear', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -26, spinAxis: 'x' }
    }));
    const sideCogPts = makeCogPoints(12, 0.044 * S, 0.033 * S, 0.46);
    const sideCogGeo = makeBeveledExtrude(sideCogPts, 0.012 * S, 0.0025 * S, { axis: 'x' });
    gearPivot.add(makeMesh('flank_escapement_gear', sideCogGeo, matSteel));
    sideCogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.014 * S], [0.014 * S, -0.014 * S], [0.016 * S, 0.010 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const gearHub = makeMesh('flank_gear_hub', gearHubGeo, matBrass);
    gearHub.rotation.z = Math.PI * 0.5;
    gearPivot.add(gearHub);
    gearHubGeo.dispose();

    if (hasWindupKey) {
        const keyPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', bodyPivot, [0.034 * S, L.pronotumY + L.pronotumRy * 0.82, L.pronotumZ - 0.022 * S], {
            role: 'windup_key', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        }));
        const keyOff = makeOffsetGroup(keyPivot, 'windup_key_offset', [-0.14, 0.25, -0.18], [0, 0, 0]);
        const shaftGeo = makeLatheProfile([
            [0, -0.016 * S], [0.014 * S, -0.016 * S], [0.016 * S, 0.004 * S],
            [0.010 * S, 0.012 * S], [0.009 * S, 0.068 * S], [0.015 * S, 0.074 * S], [0, 0.074 * S]
        ], 12);
        keyOff.add(makeMesh('windup_key_shaft', shaftGeo, matBrass));
        shaftGeo.dispose();

        const bowPts = [
            [-0.056 * S, 0.064 * S], [-0.064 * S, 0.096 * S], [-0.042 * S, 0.122 * S],
            [-0.010 * S, 0.112 * S], [0, 0.096 * S], [0.010 * S, 0.112 * S],
            [0.042 * S, 0.122 * S], [0.064 * S, 0.096 * S], [0.056 * S, 0.064 * S],
            [0.020 * S, 0.062 * S], [0, 0.072 * S], [-0.020 * S, 0.062 * S]
        ];
        const holeL = [[-0.046 * S, 0.078 * S], [-0.046 * S, 0.104 * S], [-0.018 * S, 0.104 * S], [-0.018 * S, 0.078 * S]];
        const holeR = [[0.018 * S, 0.078 * S], [0.018 * S, 0.104 * S], [0.046 * S, 0.104 * S], [0.046 * S, 0.078 * S]];
        const bowGeo = makeBeveledExtrude(bowPts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, holes: [holeL, holeR] });
        keyOff.add(makeMesh('windup_key_bow', bowGeo, matBrass));
        bowGeo.dispose();

        // Asymmetric miniature brass pressure gauge on left-front pronotum flank
        const gaugeBaseGeo = makeLatheProfile([
            [0, -0.012 * S], [0.024 * S, -0.012 * S], [0.026 * S, 0.008 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const gaugeBezel = makeMesh('pronotum_pressure_gauge', gaugeBaseGeo, matSteel);
        gaugeBezel.position.set(L.pronotumRx * 0.78, L.pronotumY + 0.018 * S, L.pronotumZ + 0.024 * S);
        gaugeBezel.rotation.set(0.18, 0.22, -Math.PI * 0.36);
        bodyPivot.add(gaugeBezel);
        gaugeBaseGeo.dispose();
        mountSurfaceDecal('pressure_gauge_face', gaugeBezel, matGaugeDecal, [0.038 * S, 0.038 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S
        });
    }

    // ---- 4. Articulated Twin Elytra (Wing Cases) & Translucent Clockwork Under-Wings ----
    const elytronGeo = makeCurvedPatch(L.elytraW, L.elytraLen, 0.014 * S, 4.2 / S, 2.2 / S, { segX: 10, segY: 12, oval: 0.88 });
    const wingBladePts = [
        [0, 0], [0.065 * S, 0.018 * S], [0.195 * S, 0.012 * S],
        [0.245 * S, -0.022 * S], [0.185 * S, -0.064 * S], [0.055 * S, -0.052 * S]
    ];
    const wingBladeGeo = makeBeveledExtrude(wingBladePts, 0.004 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.014 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytronPivot = markNamedPart(mountPivotAtLocal(`elytron_${side}_pivot`, bodyPivot, [sgn * 0.022 * S, L.elytraHingeY, L.elytraHingeZ], {
            role: 'elytron_wingcase', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-55, 5], y: side === 'l' ? [0, 45] : [-45, 0], z: side === 'l' ? [0, 42] : [-42, 0] }
        }));
        const openPitch = -elytraOpen * 0.54;
        const openYaw = sgn * elytraOpen * 0.42;
        const openRoll = sgn * elytraOpen * 0.34;
        const elytronOff = makeOffsetGroup(elytronPivot, `elytron_${side}_offset`, [openPitch, openYaw, openRoll], [0, 0, 0]);

        const shell = makeMesh(`beetle_elytron_${side}`, elytronGeo, matElytra);
        shell.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.24);
        shell.position.set(sgn * (L.elytraW * 0.40), -0.008 * S, -L.elytraLen * 0.46);
        elytronOff.add(shell);

        // Burnished brass edge rib framing each elytron
        const ribGeo = makeTaperedTube([
            [sgn * 0.006 * S, 0.006 * S, 0],
            [sgn * 0.012 * S, 0.014 * S, -L.elytraLen * 0.48],
            [sgn * 0.018 * S, -0.026 * S, -L.elytraLen * 0.90]
        ], [0.007 * S, 0.008 * S, 0.005 * S], 12, 6);
        elytronOff.add(makeMesh(`elytron_rib_${side}`, ribGeo, matBrass));
        ribGeo.dispose();

        // Hinged brass knuckle cylinder at the root
        const hingeKnuckle = makeMesh(`elytron_hinge_${side}`, makeRoundedBox(0.024 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.2), matSteel);
        hingeKnuckle.position.set(sgn * 0.012 * S, 0.002 * S, 0.004 * S);
        elytronOff.add(hingeKnuckle);

        // Maker's filigree crest decal on the outer shell
        mountSurfaceDecal(`elytron_filigree_${side}`, shell, matFiligreeDecal, [0.068 * S, 0.088 * S], {
            face: '+z', surfaceOffset: 0.004 * S, conformToSurface: 'auto'
        });

        // Translucent clockwork under-wing deployed beneath each elytron
        const wingPivot = mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * 0.032 * S, L.elytraHingeY - 0.014 * S, L.elytraHingeZ - 0.012 * S], {
            role: 'underwing_deploy', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: side === 'l' ? [-10, 75] : [-75, 10], z: side === 'l' ? [-15, 35] : [-35, 15] }
        });
        const deployYaw = sgn * (0.18 + elytraOpen * 0.95);
        const deployRoll = sgn * (0.04 + elytraOpen * 0.24);
        const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_offset`, [-elytraOpen * 0.12, deployYaw, deployRoll], [0, 0, 0]);

        const wingVane = makeMesh(`clockwork_underwing_${side}`, wingBladeGeo, matWingGlass, false);
        wingVane.rotation.y = side === 'l' ? -Math.PI * 0.5 : Math.PI * 0.5;
        if (side === 'r') wingVane.rotation.z = Math.PI;
        wingVane.position.set(sgn * 0.008 * S, 0, -0.014 * S);
        wingOff.add(wingVane);

        const sparGeo = makeTaperedTube([
            [0, 0.002 * S, 0],
            [sgn * 0.022 * S, 0.004 * S, -0.115 * S],
            [sgn * 0.016 * S, 0.001 * S, -0.225 * S]
        ], [0.005 * S, 0.004 * S, 0.0025 * S], 10, 6);
        wingOff.add(makeMesh(`underwing_spar_${side}`, sparGeo, matBrass));
        sparGeo.dispose();
    }
    elytronGeo.dispose();
    wingBladeGeo.dispose();

    // ---- 5. Articulated Head, Compound Eyes, Mandibles & Lower Cephalic Horn ----
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-28, 28], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.56,
        snoutH: L.craniumH * 0.52,
        snoutDrop: 0.006 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('beetle_head', headGeo, matIron));
    headPivot.add(headMesh);
    headGeo.dispose();

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        primary: matBrass, trim: matIron, horn: matSteel, trimDark: matIron
    }, {
        archetypeRole: 'arthropod_insect',
        irisColor: glowHex,
        hasArticulatedJaw: true,
        jawOpenRatio: 0.14
    });

    // Brass brow visor shield over the insect head
    const browGeo = makeCurvedPatch(L.craniumW * 0.86, L.headLen * 0.62, 0.008 * S, 7.5 / S, 3.0 / S, { segX: 8, segY: 6, oval: 0.8 });
    const browPlate = makeMesh('head_brass_brow', browGeo, matBrass);
    browPlate.rotation.x = -Math.PI * 0.44;
    browPlate.position.set(0, L.craniumH * 0.42, L.headLen * 0.24);
    headPivot.add(browPlate);
    browGeo.dispose();

    // Iconic Lower Cephalic Horn (curves forward and UPWARD to oppose the upper thoracic horn)
    const lHornPts = [
        [0, -0.004 * S, L.headLen * 0.44],
        [0, -0.012 * S, L.headLen * 0.44 + L.lowerHornLen * 0.42],
        [0, 0.014 * S, L.headLen * 0.44 + L.lowerHornLen * 0.78],
        [0, 0.056 * S, L.headLen * 0.44 + L.lowerHornLen * 1.02]
    ];
    const lHornGeo = makeTaperedTube(lHornPts, [0.022 * S, 0.016 * S, 0.012 * S, 0.005 * S], 16, 10, {
        profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
    });
    headPivot.add(markNamedPart(makeMesh('hercules_lower_horn', lHornGeo, matBrass)));
    lHornGeo.dispose();

    const lToothGeo = makeBeveledExtrude([[0, 0], [0.016 * S, 0], [0.006 * S, 0.018 * S]], 0.009 * S, 0.002 * S, { axis: 'x' });
    const lTooth = makeMesh('lower_horn_tooth', lToothGeo, matSteel);
    lTooth.position.set(0, 0.006 * S, L.headLen * 0.44 + L.lowerHornLen * 0.62);
    headPivot.add(lTooth);
    lToothGeo.dispose();

    // Clubbed lamellate scarab antennae
    const clubLeafGeo = makeBeveledExtrude([[0, 0], [0.024 * S, 0.005 * S], [0.028 * S, 0], [0.022 * S, -0.005 * S]], 0.003 * S, 0.001 * S, { axis: 'y' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antGeo = makeTaperedTube([
            [sgn * L.craniumW * 0.36, -0.002 * S, L.headLen * 0.38],
            [sgn * (L.craniumW * 0.56 + 0.025 * S), 0.008 * S, L.headLen * 0.62],
            [sgn * (L.craniumW * 0.64 + 0.044 * S), 0.016 * S, L.headLen * 0.84]
        ], [0.005 * S, 0.004 * S, 0.0035 * S], 10, 6);
        headPivot.add(makeMesh(`antenna_stalk_${side}`, antGeo, matSteel));
        antGeo.dispose();

        for (let f = 0; f < 3; f++) {
            const leaf = makeMesh(`antenna_club_${side}_${f}`, clubLeafGeo, matBrass);
            leaf.position.set(sgn * (L.craniumW * 0.64 + 0.042 * S), 0.016 * S + (f - 1) * 0.005 * S, L.headLen * 0.84);
            leaf.rotation.y = side === 'l' ? -0.45 - f * 0.18 : Math.PI + 0.45 + f * 0.18;
            headPivot.add(leaf);
        }
    }
    clubLeafGeo.dispose();

    // ---- 6. Six Articulated Mechanical Clockwork Legs (leg_l1..3_pivot, leg_r1..3_pivot) ----
    const footTargetY = -L.hipY + L.footPadH * 0.5;
    const legConfigs = [
        { idx: 1, zCoxa: L.frontZ, xCoxa: 0.088 * S, xKnee: 0.172 * S, yKnee: 0.028 * S, zKnee: L.frontZ + 0.068 * S, xFoot: 0.218 * S, zFoot: L.frontZ + 0.112 * S },
        { idx: 2, zCoxa: L.midZ, xCoxa: 0.106 * S, xKnee: 0.204 * S, yKnee: 0.024 * S, zKnee: L.midZ - 0.012 * S, xFoot: 0.262 * S, zFoot: L.midZ - 0.026 * S },
        { idx: 3, zCoxa: L.rearZ, xCoxa: 0.094 * S, xKnee: 0.188 * S, yKnee: 0.028 * S, zKnee: L.rearZ - 0.082 * S, xFoot: 0.240 * S, zFoot: L.rearZ - 0.132 * S }
    ];

    const coxaHubGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.032 * S, 0.008 * S, 2, 2.2);
    const kneeGearPts = makeCogPoints(8, 0.020 * S, 0.014 * S, 0.45);
    const kneeGearGeo = makeBeveledExtrude(kneeGearPts, 0.014 * S, 0.002 * S, { axis: 'z' });
    const tarsusFootGeo = makeRoundedBox(0.030 * S, L.footPadH, 0.042 * S, 0.007 * S, 2, 2.2);
    const clawGeo = makeBeveledExtrude([[0, 0], [0.016 * S, 0], [0.022 * S, -0.010 * S], [0.004 * S, -0.008 * S]], 0.005 * S, 0.001 * S, { axis: 'x' });

    const legLengths = [];
    for (const cfg of legConfigs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${cfg.idx}`;
            const legRes = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos: [sgn * cfg.xCoxa, -0.024 * S, cfg.zCoxa],
                kneePos: [sgn * cfg.xKnee, cfg.yKnee, cfg.zKnee],
                footPos: [sgn * cfg.xFoot, footTargetY, cfg.zFoot],
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y'],
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { z: [-32, 32] },
                kneeLimitsDeg: { z: [-45, 35] }
            });
            legLengths.push(legRes.legLength);

            const coxaHub = makeMesh(`${prefix}_coxa_hub`, coxaHubGeo, matIron);
            legRes.coxaPivot.add(coxaHub);

            makeStrutBetween(`${prefix}_femur_strut`, [0, 0, 0], legRes.femurEndLocal, [0.015 * S, 0.013 * S], matBrass, {
                embed: 0.010 * S, radialSeg: 8, parent: legRes.femurHost
            });

            const kneeDrum = makeMesh(`${prefix}_knee_gear`, kneeGearGeo, matSteel);
            legRes.kneePivot.add(kneeDrum);

            makeStrutBetween(`${prefix}_tibia_strut`, [0, 0, 0], legRes.footEndLocal, [0.012 * S, 0.008 * S], matIron, {
                embed: 0.008 * S, radialSeg: 8, parent: legRes.kneePivot
            });

            // Sculpted brass tarsus foot pad + twin claws planted at footEndLocal
            const footGrp = makeGroup(`${prefix}_tarsus_group`);
            footGrp.position.set(legRes.footEndLocal[0], legRes.footEndLocal[1], legRes.footEndLocal[2]);
            footGrp.add(makeMesh(`${prefix}_foot_pad`, tarsusFootGeo, matBrass));
            for (const cSgn of [-1, 1]) {
                const claw = makeMesh(`${prefix}_claw_${cSgn > 0 ? 'a' : 'b'}`, clawGeo, matSteel);
                claw.position.set(cSgn * 0.009 * S, -0.002 * S, 0.014 * S);
                claw.rotation.y = cSgn * 0.25;
                footGrp.add(claw);
            }
            legRes.kneePivot.add(footGrp);
        }
    }
    coxaHubGeo.dispose();
    kneeGearGeo.dispose();
    tarsusFootGeo.dispose();
    clawGeo.dispose();

    // ---- 7. Standard Hardware Sockets & Analytical Colliders ----
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headPivot;
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', mouthHost, [0, -0.012 * S, L.headLen * 0.58], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, L.pronotumY + L.pronotumRy * 0.96, L.elytraHingeZ + 0.018 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider([chassisMesh, pronotumMesh], { name: 'col_beetle_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(upperHornMesh, { name: 'col_beetle_horn', type: 'box', parentNode: bodyPivot, layer: 'creature' });

    const avgLegLen = legLengths.reduce((acc, v) => acc + v, 0) / Math.max(1, legLengths.length);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number((legLengths[0] || avgLegLen).toFixed(4)),
            rearLegLength: Number((legLengths[4] || avgLegLen).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}