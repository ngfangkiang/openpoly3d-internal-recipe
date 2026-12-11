// Asset: mech_ammo_drum | Pack: factory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_ammo_drum',
    name: 'Mech Heavy Autocannon Ammo Drum',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'ammo_feed', 'pipe_ports'],
    sceneTags: ['mech', 'ammo', 'drum', 'ordnance', 'machinery', 'scifi', 'industrial', 'heavy_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'hazard_yellow', 'orbital_gunmetal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        drumWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasFeedChute: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive Drum', values: { colorway: 'tactical_olive', accentColor: '', shellCount: 12, drumWidth: 1.0, hasFeedChute: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 8-Round Reserve', values: { colorway: 'orbital_gunmetal', accentColor: '', shellCount: 8, drumWidth: 0.85, hasFeedChute: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 16-Round Hazard', values: { colorway: 'hazard_yellow', accentColor: '', shellCount: 16, drumWidth: 1.2, hasFeedChute: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Telemetry', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', shellCount: 14, drumWidth: 1.0, hasFeedChute: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Orbital Sealed Drum', values: { colorway: 'orbital_gunmetal', accentColor: '#FF9E2C', shellCount: 10, drumWidth: 1.1, hasFeedChute: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_autocannon_turret', 'mech_ammo_crate_rack', 'mech_hydraulic_loader', 'mech_coolant_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_yellow', 'orbital_gunmetal'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellCount = clampInt(options.shellCount, 8, 16, 12);
    const drumWidth = clamp(options.drumWidth, 0.85, 1.2, 1.0);
    const hasFeedChute = options.hasFeedChute !== undefined ? Boolean(options.hasFeedChute) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, shellCount, drumWidth, hasFeedChute, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { armor: '#4B5D47', frame: '#323842', brass: '#D4A24C', tip: '#C46A3B', steel: '#B8C4D0', rubber: '#23272E', glow: '#3FB950', stripe: '#E5A93B' },
        hazard_yellow: { armor: '#D69E2E', frame: '#2E333B', brass: '#D9A74A', tip: '#C94A38', steel: '#C2CDD8', rubber: '#1F2329', glow: '#FF9E2C', stripe: '#252930' },
        orbital_gunmetal: { armor: '#525E6E', frame: '#2B313B', brass: '#CFA052', tip: '#B85A3A', steel: '#D0DBE6', rubber: '#20242B', glow: '#00E5FF', stripe: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const drumLen = 0.72 * drumWidth * S;
    const L = strictLayout({
        S,
        drumWidth,
        shellCount,
        baseW: 1.18 * S,
        baseH: 0.14 * S,
        baseD: drumLen + 0.22 * S,
        axleY: 0.62 * S,
        rDrumOuter: 0.46 * S,
        rDrumInner: 0.39 * S,
        drumLen,
        drumHalfD: drumLen * 0.5,
        rShellRing: 0.275 * S,
        rShell: 0.044 * S,
        rGear: 0.345 * S,
        rSideWheel: 0.145 * S,
        rGauge: 0.095 * S,
        cheekX: 0.50 * S,
        teleX: 0.54 * S,
        teleY: 0.50 * S
    });

    const matArmor = makeMat('mat_drum_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drum_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.74,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_drum_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matShellTip = makeMat('mat_drum_shell_tip', 'metal_hardware', {
        color: pal.tip, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGearX = makeMat('mat_drum_gear_x', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_drum_sight_glass', 'glass_clear', {
        color: '#9EDAF5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_drum_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const roundTotal = shellCount * 40;
    const matCounterDecal = makeCanvasDecal('mat_drum_counter_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10151C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('30MM HV-AP // READY', 26, 52, w - 52);
        ctx2d.font = 'bold 84px monospace';
        ctx2d.fillText(`${String(roundTotal).padStart(4, '0')}`, 26, 148, w - 52);
        const bars = 10;
        const barW = (w - 64) / bars - 6;
        for (let b = 0; b < bars; b++) {
            ctx2d.fillStyle = b < 8 ? glowHex : '#283240';
            ctx2d.fillRect(26 + b * (barW + 6), 184, barW, 38);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_drum_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -4; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 44);
            ctx2d.lineTo(i * 48 - 34, 44);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, h - 44);
            ctx2d.lineTo(i * 48 + 24, h - 44);
            ctx2d.lineTo(i * 48 - 10, h);
            ctx2d.lineTo(i * 48 - 34, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MECH-30 // DRUM', w * 0.5, 134, w - 48);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText(`CAP ${roundTotal} RDS  HIGH VELOCITY`, w * 0.5, 182, w - 48);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.14 });

    const matGaugeDecal = makeCanvasDecal('mat_drum_rear_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141920';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#C8D2DC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const ang = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = t >= 7 ? '#FF4B4B' : '#DCE4EC';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.39, cy + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22); ctx2d.stroke();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#9AA6B4';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + 56, 96);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drum_armor) matByName.mat_drum_armor.color.set(p.armor);
        if (matByName.mat_drum_frame) matByName.mat_drum_frame.color.set(p.frame);
        if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
        if (matByName.mat_drum_shell_tip) matByName.mat_drum_shell_tip.color.set(p.tip);
        if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.steel);
        if (matByName.mat_drum_gear_x) matByName.mat_drum_gear_x.color.set(p.steel);
        if (matByName.mat_drum_status_glow) {
            matByName.mat_drum_status_glow.color.set(g);
            setDayEmissive(matByName.mat_drum_status_glow, g, 0.35);
            setNightEmissive(matByName.mat_drum_status_glow, g, 1.65);
        }
        if (matByName.mat_drum_counter_ui) {
            setDayEmissive(matByName.mat_drum_counter_ui, g, 0.30);
            setNightEmissive(matByName.mat_drum_counter_ui, g, 1.35);
        }
        if (matByName.mat_drum_rear_gauge) {
            setDayEmissive(matByName.mat_drum_rear_gauge, g, 0.22);
            setNightEmissive(matByName.mat_drum_rear_gauge, g, 1.15);
        }
    });

    const baseGroup = markNamedPart(makeMesh('drum_skid_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, L.baseH * 0.72, L.baseD * 0.90, 0.022 * S, 2, 2.55)), matFrame));
    baseGroup.position.set(0, L.baseH * 0.62, 0);
    animGroup.add(baseGroup);

    const skidGeo = makeRoundedBox(0.18 * S, L.baseH, L.baseD, 0.024 * S, 2, 2.5);
    const padGeo = makeRoundedBox(0.15 * S, 0.036 * S, 0.20 * S, 0.010 * S, 1, 2.4);
    const boltGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`drum_floor_skid_${tag}`, skidGeo, matRubber));
        skid.position.set(sx * (L.baseW * 0.42), L.baseH * 0.5, 0);
        animGroup.add(skid);
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const pad = makeMesh(`drum_rubber_foot_${tag}_${zTag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.42), 0.018 * S, sz * (L.baseD * 0.36));
            animGroup.add(pad);
            const bolt = makeMesh(`drum_skid_bolt_${tag}_${zTag}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.012 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    skidGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    const cheekPts = [
        [-0.36 * S, 0],
        [0.36 * S, 0],
        [0.24 * S, 0.44 * S],
        [0.12 * S, 0.52 * S],
        [-0.12 * S, 0.52 * S],
        [-0.24 * S, 0.44 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.075 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`drum_cradle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame));
        cheek.position.set(sx * L.cheekX, L.baseH * 0.90, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const drumShellProfile = [
        [L.rDrumInner * 0.92, -L.drumHalfD],
        [L.rDrumOuter * 0.94, -L.drumHalfD],
        [L.rDrumOuter, -L.drumHalfD + 0.035 * S],
        [L.rDrumOuter, L.drumHalfD - 0.035 * S],
        [L.rDrumOuter * 0.96, L.drumHalfD],
        [L.rDrumInner * 0.96, L.drumHalfD],
        [L.rDrumInner, L.drumHalfD - 0.028 * S],
        [L.rDrumInner, -L.drumHalfD + 0.075 * S],
        [L.rDrumInner * 0.92, -L.drumHalfD + 0.075 * S],
        [0, -L.drumHalfD + 0.075 * S],
        [0, -L.drumHalfD],
        [L.rDrumInner * 0.92, -L.drumHalfD]
    ];
    const drumShellGeo = makeLatheProfile(drumShellProfile, 28);
    drumShellGeo.rotateX(Math.PI * 0.5);
    const drumHousing = markNamedPart(makeMesh('drum_armored_casing', drumShellGeo, matArmor));
    drumHousing.position.set(0, L.axleY, 0);
    animGroup.add(drumHousing);
    drumShellGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rDrumOuter + 0.012 * S, 0.022 * S, 10, 28);
    for (const zOff of [-L.drumHalfD * 0.64, L.drumHalfD * 0.64]) {
        const band = makeMesh(`drum_reinforce_band_${zOff > 0 ? 'f' : 'b'}`, bandGeo, matFrame);
        band.position.set(0, L.axleY, zOff);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rDrumInner + 0.022 * S, 0.024 * S, 10, 28);
    const frontBezel = markNamedPart(makeMesh('drum_front_bezel_ring', bezelRingGeo, matFrame));
    frontBezel.position.set(0, L.axleY, L.drumHalfD + 0.004 * S);
    animGroup.add(frontBezel);
    bezelRingGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.026 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rBolt = L.rDrumInner + 0.026 * S;
        const rv = makeMesh(`drum_bezel_bolt_${i + 1}`, rivetGeo, matSteel);
        rv.position.set(Math.cos(ang) * rBolt, L.axleY + Math.sin(ang) * rBolt, L.drumHalfD + 0.016 * S);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const sightGlassGeo = new THREE.RingGeometry(0.14 * S, L.rDrumInner * 0.96, 28);
    const sightGlass = makeMesh('drum_front_sight_glass', sightGlassGeo, matGlass, false);
    sightGlass.position.set(0, L.axleY, L.drumHalfD - 0.012 * S);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'ammo_carousel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(shellCount, L.rGear, L.rGear * 0.84, 0.44), 0.065 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    const cogMesh = markNamedPart(makeMesh('drum_rotor_cog', cogGeo, matSteel));
    cogMesh.position.set(0, 0, L.drumHalfD - 0.085 * S);
    rotorPivot.add(cogMesh);
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -L.drumHalfD + 0.09 * S],
        [0.12 * S, -L.drumHalfD + 0.09 * S],
        [0.12 * S, L.drumHalfD - 0.02 * S],
        [0.145 * S, L.drumHalfD - 0.02 * S],
        [0.145 * S, L.drumHalfD + 0.032 * S],
        [0.09 * S, L.drumHalfD + 0.056 * S],
        [0, L.drumHalfD + 0.056 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('drum_rotor_shaft_hub', hubGeo, matSteel)));
    hubGeo.dispose();

    const spokeGeo = makeRoundedBox(0.048 * S, L.rDrumInner * 1.65, 0.028 * S, 0.008 * S, 1, 2.6);
    for (let sp = 0; sp < 3; sp++) {
        const spoke = makeMesh(`drum_rotor_spider_${sp + 1}`, spokeGeo, matFrame);
        spoke.position.set(0, 0, L.drumHalfD - 0.038 * S);
        spoke.rotation.z = (sp / 3) * Math.PI;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    const shellCasingLen = L.drumLen * 0.56;
    const shellTipLen = L.drumLen * 0.24;
    const casingGeo = makeLatheProfile([
        [0, -shellCasingLen * 0.5],
        [L.rShell * 1.06, -shellCasingLen * 0.5],
        [L.rShell * 1.06, -shellCasingLen * 0.42],
        [L.rShell * 0.92, -shellCasingLen * 0.40],
        [L.rShell, -shellCasingLen * 0.34],
        [L.rShell * 0.96, shellCasingLen * 0.38],
        [L.rShell * 0.72, shellCasingLen * 0.5],
        [0, shellCasingLen * 0.5]
    ], 12);
    casingGeo.rotateX(Math.PI * 0.5);

    const tipGeo = makeLatheProfile([
        [0, 0],
        [L.rShell * 0.72, 0],
        [L.rShell * 0.68, shellTipLen * 0.32],
        [L.rShell * 0.36, shellTipLen * 0.78],
        [L.rShell * 0.10, shellTipLen],
        [0, shellTipLen]
    ], 12);
    tipGeo.rotateX(Math.PI * 0.5);

    for (let s = 0; s < shellCount; s++) {
        const ang = (s / shellCount) * Math.PI * 2;
        const sx = Math.cos(ang) * L.rShellRing;
        const sy = Math.sin(ang) * L.rShellRing;
        const casing = makeMesh(`drum_shell_case_${s + 1}`, casingGeo, matBrass);
        casing.position.set(sx, sy, -0.06 * S);
        rotorPivot.add(casing);
        const tip = makeMesh(`drum_shell_tip_${s + 1}`, tipGeo, matShellTip);
        tip.position.set(sx, sy, -0.06 * S + shellCasingLen * 0.5 - 0.008 * S);
        rotorPivot.add(tip);
    }
    casingGeo.dispose();
    tipGeo.dispose();

    const rearBulkhead = markNamedPart(makeMesh('drum_rear_vent_panel', makeRecessedPanel(0.46 * S, 0.38 * S, 0.075 * S, 0.048 * S, 0.036 * S, 0.012 * S, { upAxis: '-z' }), matFrame));
    rearBulkhead.position.set(0, L.axleY - 0.06 * S, -L.drumHalfD - 0.022 * S);
    animGroup.add(rearBulkhead);

    const ventSlatGeo = makeRoundedBox(0.32 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.6);
    for (let v = 0; v < 4; v++) {
        const slat = makeMesh(`drum_rear_vent_slat_${v + 1}`, ventSlatGeo, matArmor);
        slat.position.set(0, L.axleY - 0.16 * S + v * 0.065 * S, -L.drumHalfD - 0.042 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }
    ventSlatGeo.dispose();

    const rearFlangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.038 * S],
        [0.105 * S, 0.038 * S], [0.105 * S, 0.115 * S], [0, 0.115 * S]
    ], 16);
    rearFlangeGeo.rotateX(-Math.PI * 0.5);
    const rearPort = markNamedPart(makeMesh('drum_rear_dock_flange', rearFlangeGeo, matSteel));
    rearPort.position.set(-0.18 * S, L.axleY + 0.19 * S, -L.drumHalfD + 0.01 * S);
    animGroup.add(rearPort);
    rearFlangeGeo.dispose();

    const gaugePodGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.052 * S],
        [L.rGauge * 1.02, 0.062 * S], [0, 0.062 * S]
    ], 18);
    gaugePodGeo.rotateX(-Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('drum_rear_gauge_pod', gaugePodGeo, matFrame));
    gaugePod.position.set(0.18 * S, L.axleY + 0.19 * S, -L.drumHalfD + 0.005 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();
    mountSurfaceDecal('drum_rear_gauge_face', gaugePod, matGaugeDecal, [L.rGauge * 1.80, L.rGauge * 1.80], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const topSpine = markNamedPart(makeMesh('drum_top_armor_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.095 * S, L.drumLen * 0.82, 0.018 * S, 2, 2.55)), matArmor));
    topSpine.position.set(0, L.axleY + L.rDrumOuter + 0.025 * S, 0);
    animGroup.add(topSpine);
    mountSurfaceDecal('drum_top_caliber_stencil', topSpine, matStencilDecal, [0.30 * S, 0.16 * S], {
        face: '+y', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lugPts = [
        [-0.08 * S, -0.02 * S, 0],
        [-0.08 * S, 0.085 * S, 0],
        [0, 0.105 * S, 0],
        [0.08 * S, 0.085 * S, 0],
        [0.08 * S, -0.02 * S, 0]
    ];
    const lugGeo = makeTaperedTube(lugPts, 0.022 * S, 14, 8);
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`drum_lifting_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
        lug.position.set(0, L.axleY + L.rDrumOuter + 0.055 * S, sz * (L.drumHalfD * 0.62));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const beaconCollarGeo = makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.03 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 12);
    const beaconBase = makeMesh('drum_beacon_collar', beaconCollarGeo, matFrame);
    beaconBase.position.set(-0.14 * S, L.axleY + L.rDrumOuter + 0.068 * S, L.drumHalfD * 0.30);
    const beaconDome = makeMesh('drum_status_beacon', new THREE.SphereGeometry(0.040 * S, 12, 8), matGlow, false);
    beaconDome.position.set(-0.14 * S, L.axleY + L.rDrumOuter + 0.118 * S, L.drumHalfD * 0.30);
    animGroup.add(beaconBase, beaconDome);
    beaconCollarGeo.dispose();

    const teleBox = markNamedPart(makeMesh('drum_telemetry_housing', makeRecessedPanel(0.18 * S, 0.24 * S, 0.32 * S, 0.028 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' }), matFrame));
    teleBox.position.set(L.teleX, L.teleY, 0.06 * S);
    animGroup.add(teleBox);
    mountSurfaceDecal('drum_telemetry_screen', teleBox, matCounterDecal, [0.13 * S, 0.17 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const conduitPts = [
        [L.teleX - 0.02 * S, L.teleY + 0.11 * S, 0.02 * S],
        [L.teleX + 0.03 * S, L.axleY + 0.20 * S, -0.06 * S],
        [0.24 * S, L.axleY + L.rDrumOuter - 0.01 * S, -0.10 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, 14, 8);
    animGroup.add(makeMesh('drum_telemetry_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.cheekX - 0.055 * S, L.axleY, 0], {
        role: 'tension_ratchet',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sideWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rSideWheel, L.rSideWheel * 0.80, 0.45), 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('drum_tension_wheel', sideWheelGeo, matGearX)));
    sideWheelGeo.dispose();
    const wheelHubGeo = makeLatheProfile([[0, -0.04 * S], [0.052 * S, -0.04 * S], [0.052 * S, 0.04 * S], [0, 0.04 * S]], 12);
    wheelHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('drum_tension_hub', wheelHubGeo, matFrame));
    wheelHubGeo.dispose();
    const handleBar = makeMesh('drum_tension_crank', makeRoundedBox(0.034 * S, 0.034 * S, 0.08 * S, 0.008 * S, 1, 2.5), matBrass);
    handleBar.position.set(-0.046 * S, L.rSideWheel * 0.62, 0);
    gearPivot.add(handleBar);

    const sideBumper = makeMesh('drum_left_guard_bumper', makeRoundedBox(0.085 * S, 0.14 * S, L.drumLen * 0.72, 0.016 * S, 2, 2.5), matArmor);
    sideBumper.position.set(-L.cheekX - 0.025 * S, L.baseH + 0.16 * S, 0);
    animGroup.add(sideBumper);

    let feedPortPos = [0, L.axleY + L.rDrumOuter + 0.08 * S, 0];
    if (hasFeedChute) {
        const chuteBase = markNamedPart(makeMesh('drum_feed_chute_throat', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.30 * S, 0.018 * S, 2, 2.55)), matArmor));
        chuteBase.position.set(0.32 * S, L.axleY + L.rDrumOuter * 0.84, 0);
        chuteBase.rotation.z = -0.34;
        animGroup.add(chuteBase);

        const chuteCollar = markNamedPart(makeMesh('drum_feed_chute_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.075 * S, 0.34 * S, 0.014 * S, 2, 2.6)), matFrame));
        chuteCollar.position.set(0.37 * S, L.axleY + L.rDrumOuter + 0.095 * S, 0);
        chuteCollar.rotation.z = -0.22;
        animGroup.add(chuteCollar);

        const beltShellGeo = makeLatheProfile([
            [0, -0.10 * S], [0.030 * S, -0.10 * S], [0.030 * S, 0.04 * S],
            [0.018 * S, 0.10 * S], [0, 0.10 * S]
        ], 10);
        beltShellGeo.rotateX(Math.PI * 0.5);
        for (let k = 0; k < 3; k++) {
            const bShell = makeMesh(`drum_chute_belt_round_${k + 1}`, beltShellGeo, matBrass);
            bShell.position.set(0.29 * S + k * 0.072 * S, L.axleY + L.rDrumOuter + 0.135 * S - k * 0.014 * S, 0);
            animGroup.add(bShell);
        }
        beltShellGeo.dispose();

        makeStrutBetween('drum_chute_brace_f', [0.46 * S, L.axleY + 0.14 * S, 0.13 * S], [0.39 * S, L.axleY + L.rDrumOuter + 0.04 * S, 0.13 * S], 0.018 * S, matSteel, { embed: 0.015 * S, parent: animGroup });
        makeStrutBetween('drum_chute_brace_b', [0.46 * S, L.axleY + 0.14 * S, -0.13 * S], [0.39 * S, L.axleY + L.rDrumOuter + 0.04 * S, -0.13 * S], 0.018 * S, matSteel, { embed: 0.015 * S, parent: animGroup });

        feedPortPos = [0.38 * S, L.axleY + L.rDrumOuter + 0.16 * S, 0];
    }

    addSocket('port_a', animGroup, feedPortPos, [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'], provides: 'ammo_quiver' });
    addSocket('port_b', animGroup, [-0.18 * S, L.axleY + 0.19 * S, -L.drumHalfD - 0.11 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('pickup_center', animGroup, [0, L.axleY, 0], [0, 0, 0], { provides: 'pickup' });

    addAutoCollider([baseGroup], { name: 'col_drum_skid', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([drumHousing], { name: 'col_drum_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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