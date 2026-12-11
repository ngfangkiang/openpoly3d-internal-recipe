// Asset: physics_manipulator_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Zero-Point Physics Manipulator Gun: chunky vinyl_chibi industrial sci-fi two-handed tool-weapon
// Rig: handheld_showcase | core_pivot + ring_1/2_pivot + recoil_slide_pivot (-Z prismatic)

export const meta = {
    id: 'physics_manipulator_gun',
    name: 'Zero-Point Physics Manipulator Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'physics_manipulator'],
    sceneTags: ['weapon', 'scifi', 'gun', 'gravity_gun', 'physics', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'supercharged_cobalt', 'stealth_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.02 },
        prongSpread: { type: 'number', group: 'proportion', default: 0.115, min: 0.085, max: 0.155, step: 0.01 },
        hasStabilizerArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Amber MK-IV', values: { finish: 'industrial_amber', accentColor: '', barrelLength: 0.42, prongSpread: 0.115, hasStabilizerArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Unit', values: { finish: 'stealth_titanium', accentColor: '', barrelLength: 0.32, prongSpread: 0.085, hasStabilizerArch: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Overdrive Rig', values: { finish: 'industrial_amber', accentColor: '', barrelLength: 0.54, prongSpread: 0.155, hasStabilizerArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Supercharged Cobalt', values: { finish: 'supercharged_cobalt', accentColor: '#00E5FF', barrelLength: 0.44, prongSpread: 0.125, hasStabilizerArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Aperture Striker', values: { finish: 'stealth_titanium', accentColor: '#FF9E2C', barrelLength: 0.38, prongSpread: 0.145, hasStabilizerArch: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_hazmat_engineer', 'kinetic_gravity_crate', 'zero_point_power_cell', 'plasma_shield_emitter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeFaceted, makeVolumetricShellPair, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['industrial_amber', 'supercharged_cobalt', 'stealth_titanium'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.32, 0.54, 0.42);
    const prongSpread = clamp(options.prongSpread, 0.085, 0.155, 0.115);
    const hasStabilizerArch = options.hasStabilizerArch !== undefined ? Boolean(options.hasStabilizerArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, prongSpread, hasStabilizerArch, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'supercharged_cobalt' ? 'legendary' : 'epic',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        industrial_amber: {
            chassis: '#D9822B', frame: '#363C46', steel: '#B4C0CC',
            brass: '#D49A46', rubber: '#282C33', glow: '#FF9E2C', glass: '#A8E4FF'
        },
        supercharged_cobalt: {
            chassis: '#2F63B0', frame: '#29303D', steel: '#C2D0E0',
            brass: '#9FB4CC', rubber: '#22262E', glow: '#00E5FF', glass: '#8FD8FF'
        },
        stealth_titanium: {
            chassis: '#5C6674', frame: '#2E333B', steel: '#9AA6B4',
            brass: '#C48A3E', rubber: '#23272E', glow: '#FF7B29', glass: '#9AC8E0'
        }
    };
    const pal = PALETTES[finish] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chamberLen = barrelLength * 0.52 * S;
    const prongLen = barrelLength * 0.48 * S;
    const recFrontZ = 0.255 * S;
    const recRearZ = -0.095 * S;
    const coreZ = recFrontZ + chamberLen * 0.50;
    const emitterZ = recFrontZ + chamberLen;
    const muzzleZ = emitterZ + prongLen + 0.028 * S;
    const barrelY = 0.138 * S;
    const recTopY = 0.198 * S;

    const L = strictLayout({
        S,
        recW: 0.142 * S,
        recH: 0.132 * S,
        recL: recFrontZ - recRearZ,
        recMidZ: (recFrontZ + recRearZ) * 0.5,
        recFrontZ,
        recRearZ,
        recTopY,
        barrelY,
        chamberLen,
        prongLen,
        coreZ,
        emitterZ,
        muzzleZ,
        recoilStroke: 0.042 * S,
        rGrip: 0.026 * S,
        rChamber: 0.056 * S,
        rCore: 0.036 * S,
        rEmitter: 0.068 * S,
        rGauge: 0.030 * S,
        prongRad: prongSpread * S,
        railTopY: (hasStabilizerArch ? 0.278 : 0.222) * S,
        hasStabilizerArch
    });

    const matChassis = makeMat('mat_gun_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_gun_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSteel = makeMat('mat_gun_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_gun_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_gun_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_gun_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_gun_core', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_gun_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.34 : 0.22, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.15] });

    const screenDecalMat = makeCanvasDecal('mat_gun_hud_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 40px monospace';
        ctx2d.fillText('ZPE-09', 26, 62, w - 52);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillStyle = '#D8ECFF';
        ctx2d.fillText('FLUX 98%', 26, 102, w - 52);
        for (let i = 0; i < 6; i++) {
            const bh = 24 + (i % 3) * 18;
            ctx2d.fillStyle = i < 5 ? glowHex : '#4A5B70';
            ctx2d.fillRect(28 + i * 34, h - 28 - bh, 24, bh);
        }
    }, {
        width: 256, height: 192, roughness: 0.16, metalness: 0.08,
        transparent: false, emissive: glowHex,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const gaugeDecalMat = makeCanvasDecal('mat_gun_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx2d.fillStyle = '#18202A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#C8D4E0';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#FF5A36' : '#E6EFF8';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.20, metalness: 0.15, clipCircle: true });

    const stencilDecalMat = makeCanvasDecal('mat_gun_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#22262E';
        ctx2d.fillRect(0, 0, w, h * 0.34);
        ctx2d.fillStyle = '#F2B830';
        for (let i = -1; i < 7; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 + 4, h * 0.34);
            ctx2d.lineTo(i * 48 - 20, h * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E232B';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText('GRAV-MK4', 12, h * 0.82, w - 24);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gun_chassis) matByName.mat_gun_chassis.color.set(p.chassis);
        if (matByName.mat_gun_frame) matByName.mat_gun_frame.color.set(p.frame);
        if (matByName.mat_gun_steel) matByName.mat_gun_steel.color.set(p.steel);
        if (matByName.mat_gun_brass) matByName.mat_gun_brass.color.set(p.brass);
        if (matByName.mat_gun_core) {
            matByName.mat_gun_core.color.set(g);
            setDayEmissive(matByName.mat_gun_core, g, 0.45);
            setNightEmissive(matByName.mat_gun_core, g, 1.55);
        }
        if (matByName.mat_gun_halo) {
            matByName.mat_gun_halo.color.set(g);
            setDayEmissive(matByName.mat_gun_halo, g, 0.35);
            setNightEmissive(matByName.mat_gun_halo, g, 1.25);
        }
        if (matByName.mat_gun_hud_screen) {
            setDayEmissive(matByName.mat_gun_hud_screen, g, 0.35);
            setNightEmissive(matByName.mat_gun_hud_screen, g, 1.15);
        }
    });

    // 1. Ergonomic Pistol Grip (centered at [0, 0, 0]) + Trigger Guard + Rear Buttstock
    const gripGroup = markNamedPart(makeGroup('gun_grip_assembly'));
    const gripLatheGeo = makeLatheProfile([
        [0, -0.078 * S], [L.rGrip * 1.18, -0.076 * S], [L.rGrip * 1.22, -0.062 * S],
        [L.rGrip * 0.96, -0.048 * S], [L.rGrip * 1.04, -0.012 * S], [L.rGrip * 0.92, 0.025 * S],
        [L.rGrip * 1.06, 0.062 * S], [L.rGrip * 1.12, 0.088 * S], [0, 0.090 * S]
    ], 14, [0.84, 1.0, 1.22]);
    const gripMesh = makeMesh('gun_pistol_grip', gripLatheGeo, matRubber);
    gripMesh.rotation.x = -0.22;
    gripGroup.add(gripMesh);
    gripLatheGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.072 * S, 0.008 * S, 2, 2.4));
    const gripPommel = makeMesh('gun_grip_pommel', gripPommelGeo, matSteel);
    gripPommel.position.set(0, -0.078 * S, -0.018 * S);
    gripPommel.rotation.x = -0.22;
    gripGroup.add(gripPommel);
    gripPommelGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, -0.022 * S], [0.096 * S, -0.022 * S], [0.118 * S, 0.012 * S],
        [0.108 * S, 0.068 * S], [0.092 * S, 0.068 * S], [0.098 * S, 0.014 * S],
        [0.084 * S, -0.008 * S], [0.014 * S, -0.008 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const tGuard = makeMesh('gun_trigger_guard', tGuardGeo, matFrame);
    gripGroup.add(tGuard);
    tGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.044 * S, 0.064 * S], [0.062 * S, 0.064 * S], [0.054 * S, 0.022 * S], [0.040 * S, 0.026 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S });
    gripGroup.add(makeMesh('gun_trigger', triggerGeo, matBrass));
    triggerGeo.dispose();
    animGroup.add(gripGroup);

    // Rear Stock + Counterweight Battery Pack (z < 0)
    const stockGroup = markNamedPart(makeGroup('gun_rear_stock'));
    const stockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.245 * S, 0.042 * S], [-0.075 * S, 0.078 * S], [-0.075 * S, 0.184 * S],
        [-0.175 * S, 0.174 * S], [-0.245 * S, 0.148 * S]
    ], 0.088 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    stockGroup.add(makeMesh('gun_stock_body', stockBodyGeo, matFrame));
    stockBodyGeo.dispose();

    const buttPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.118 * S, 0.032 * S, 0.010 * S, 2, 2.5));
    const buttPad = makeMesh('gun_buttpad', buttPadGeo, matRubber);
    buttPad.position.set(0, 0.095 * S, -0.248 * S);
    stockGroup.add(buttPad);
    buttPadGeo.dispose();

    const capCellGeo = makeLatheProfile([
        [0, -0.055 * S], [0.032 * S, -0.055 * S], [0.036 * S, -0.045 * S],
        [0.036 * S, 0.045 * S], [0.032 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const capCell = makeMesh('gun_rear_capacitor', capCellGeo, matBrass);
    capCell.rotation.x = Math.PI * 0.5;
    capCell.position.set(0, 0.132 * S, -0.158 * S);
    stockGroup.add(capCell);
    capCellGeo.dispose();
    animGroup.add(stockGroup);

    // 2. Main Receiver Core & Chunky Industrial Shroud
    const receiverCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, L.recH * 0.88, L.recL, 0.016 * S, 2, 2.5));
    const receiverCore = markNamedPart(makeMesh('gun_receiver_core', receiverCoreGeo, matFrame));
    receiverCore.position.set(0, L.barrelY - 0.008 * S, L.recMidZ);
    animGroup.add(receiverCore);
    receiverCoreGeo.dispose();

    const upperShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH * 0.62, L.recL * 0.86, 0.020 * S, 2, 2.65, 0.94));
    const upperShell = markNamedPart(makeMesh('gun_receiver_shroud', upperShellGeo, matChassis));
    upperShell.position.set(0, L.barrelY + 0.022 * S, L.recMidZ + 0.012 * S);
    animGroup.add(upperShell);
    upperShellGeo.dispose();

    // Recessed Side Heatsink Bays (+X and -X)
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const bayGeo = makeRecessedPanel(0.024 * S, 0.062 * S, 0.145 * S, 0.010 * S, 0.012 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const bayMesh = makeMesh(`gun_heatsink_bay_${tag}`, bayGeo, matFrame);
        bayMesh.position.set(sx * (L.recW * 0.5 + 0.006 * S), L.barrelY - 0.010 * S, L.recMidZ + 0.032 * S);
        animGroup.add(bayMesh);
        bayGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const finGeo = makeRoundedBox(0.014 * S, 0.042 * S, 0.012 * S, 0.003 * S, 2, 2.2);
            const fin = makeMesh(`gun_heatsink_fin_${tag}_${k}`, finGeo, matSteel);
            fin.position.set(sx * (L.recW * 0.5 + 0.010 * S), L.barrelY - 0.010 * S, L.recMidZ - 0.012 * S + k * 0.028 * S);
            animGroup.add(fin);
            finGeo.dispose();
        }

        // Chunky domed armor rivets
        const rivGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (const rz of [-0.045 * S, 0.165 * S]) {
            const riv = makeMesh(`gun_chassis_rivet_${idx}_${rz > 0 ? 'f' : 'b'}`, rivGeo, matSteel);
            riv.position.set(sx * (L.recW * 0.50 + 0.002 * S), L.barrelY + 0.044 * S, rz);
            animGroup.add(riv);
        }
        rivGeo.dispose();
    }

    // Left-side Stencil Badge Plate (+X) & Right-side Circular Pressure Gauge (-X) — Hero Asymmetry
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.046 * S, 0.115 * S, 0.005 * S, 2, 2.4));
    const cheekL = makeMesh('gun_stencil_plate_l', cheekGeo, matChassis);
    cheekL.position.set(L.recW * 0.5 + 0.006 * S, L.barrelY + 0.036 * S, 0.045 * S);
    animGroup.add(cheekL);
    cheekGeo.dispose();
    mountSurfaceDecal('gun_stencil_decal', cheekL, stencilDecalMat, [0.092 * S, 0.038 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.014 * S],
        [L.rGauge * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const gaugeHousing = markNamedPart(makeMesh('gun_pressure_gauge_r', gaugeGeo, matBrass));
    gaugeHousing.rotation.z = Math.PI * 0.5;
    gaugeHousing.position.set(-L.recW * 0.5 + 0.002 * S, L.barrelY + 0.034 * S, 0.022 * S);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();
    mountSurfaceDecal('gun_pressure_dial', gaugeHousing, gaugeDecalMat, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Top-Rear Angled Telemetry Display Pod + Full-Bleed Screen Decal
    const hudPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.072 * S, 0.008 * S, 2, 2.4));
    const hudPod = markNamedPart(makeMesh('gun_telemetry_pod', hudPodGeo, matFrame));
    hudPod.position.set(0, L.recTopY + 0.008 * S, -0.018 * S);
    animGroup.add(hudPod);
    hudPodGeo.dispose();
    mountSurfaceDecal('gun_hud_display', hudPod, screenDecalMat, [0.068 * S, 0.052 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Forward Under-Chassis Offhand Foregrip (Two-Handed Ergonomics)
    const foreMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.088 * S, 0.009 * S, 2, 2.4));
    const foreMount = makeMesh('gun_foregrip_mount', foreMountGeo, matFrame);
    foreMount.position.set(0, 0.062 * S, 0.215 * S);
    animGroup.add(foreMount);
    foreMountGeo.dispose();

    const foreGripGeo = makeLatheProfile([
        [0, -0.056 * S], [0.024 * S, -0.054 * S], [0.026 * S, -0.040 * S],
        [0.021 * S, -0.008 * S], [0.024 * S, 0.032 * S], [0.028 * S, 0.048 * S], [0, 0.050 * S]
    ], 14, [0.92, 1.0, 1.15]);
    const foreGrip = markNamedPart(makeMesh('gun_offhand_foregrip', foreGripGeo, matRubber));
    foreGrip.position.set(0, 0.012 * S, 0.215 * S);
    foreGrip.rotation.x = 0.14;
    animGroup.add(foreGrip);
    foreGripGeo.dispose();

    // 3. Optional Dorsal Stabilizer Carry Arch + Asymmetric Power Conduit (Structure Knob)
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.165 * S, 0.005 * S, 2, 2.4));
    const railBase = makeMesh('gun_optic_rail_base', railBaseGeo, matSteel);
    railBase.position.set(0, (L.hasStabilizerArch ? 0.268 : 0.212) * S, 0.105 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    if (L.hasStabilizerArch) {
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.035 * S, 0.190 * S], [0.245 * S, 0.190 * S], [0.228 * S, 0.268 * S],
            [0.010 * S, 0.268 * S], [-0.035 * S, 0.212 * S]
        ], 0.052 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2,
            holes: [[
                [0.018 * S, 0.210 * S], [0.198 * S, 0.210 * S],
                [0.190 * S, 0.244 * S], [0.028 * S, 0.244 * S]
            ]]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh('gun_stabilizer_arch', archGeo, matChassis)));
        archGeo.dispose();

        // Asymmetric braided high-voltage conduit on +X left side
        const cableGeo = makeTaperedTube([
            [0.048 * S, 0.125 * S, -0.145 * S],
            [0.092 * S, 0.108 * S, -0.045 * S],
            [0.096 * S, 0.098 * S, 0.115 * S],
            [0.068 * S, 0.122 * S, 0.258 * S]
        ], [0.014 * S, 0.015 * S, 0.015 * S, 0.013 * S], 18, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('gun_power_conduit_l', cableGeo, matRubber)));
        cableGeo.dispose();
    }

    // 4. Open-Frame Zero-Point Containment Chamber (Core Pivot + Counter-Rotating Rings)
    const bulkheadGeo = makeLatheProfile([
        [0, 0], [L.rEmitter * 1.04, 0], [L.rEmitter * 1.04, 0.028 * S],
        [L.rChamber * 0.94, 0.042 * S], [0, 0.042 * S]
    ], 18);
    const rearBulkhead = makeMesh('gun_chamber_bulkhead_rear', bulkheadGeo, matSteel);
    rearBulkhead.rotation.x = Math.PI * 0.5;
    rearBulkhead.position.set(0, L.barrelY, L.recFrontZ - 0.010 * S);
    animGroup.add(rearBulkhead);
    bulkheadGeo.dispose();

    // 3 Structural Chamber Cage Rails connecting Receiver to Emitter Collar
    for (let i = 0; i < 3; i++) {
        const ang = (Math.PI * 0.5) + i * (Math.PI * 2 / 3);
        const cx = Math.cos(ang) * (L.rChamber + 0.014 * S);
        const cy = L.barrelY + Math.sin(ang) * (L.rChamber + 0.014 * S);
        const rail = makeStrutBetween(
            `gun_chamber_rail_${i}`,
            [cx, cy, L.recFrontZ - 0.008 * S],
            [cx, cy, L.emitterZ + 0.012 * S],
            [0.012 * S, 0.010 * S],
            matFrame,
            { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(rail);
    }

    // Translucent Containment Glass Cylinder
    const glassGeo = makeLatheProfile([
        [0, -L.chamberLen * 0.46], [L.rChamber * 0.92, -L.chamberLen * 0.46],
        [L.rChamber * 0.96, -L.chamberLen * 0.36], [L.rChamber * 0.96, L.chamberLen * 0.36],
        [L.rChamber * 0.92, L.chamberLen * 0.46], [0, L.chamberLen * 0.46]
    ], 20);
    const glassCylinder = markNamedPart(makeMesh('gun_containment_glass', glassGeo, matGlass, false));
    glassCylinder.rotation.x = Math.PI * 0.5;
    glassCylinder.position.set(0, L.barrelY, L.coreZ);
    animGroup.add(glassCylinder);
    glassGeo.dispose();

    // Core Pivot (Energy Core + Volumetric Halo)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const corePair = makeVolumetricShellPair('gun_zero_point_core', coreGemGeo, matCore, matHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    corePivot.add(corePair.group);
    coreGemGeo.dispose();

    // Counter-Rotating Field Stabilizer Rings
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.barrelY, L.coreZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Geo = new THREE.TorusGeometry(L.rCore * 1.24, 0.0065 * S, 8, 20);
    const ring1Mesh = makeMesh('gun_stabilizer_ring_1', ring1Geo, matBrass, false);
    ring1Mesh.rotation.y = 0.55;
    ring1Pivot.add(ring1Mesh);
    ring1Geo.dispose();

    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.barrelY, L.coreZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -26, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring2Geo = new THREE.TorusGeometry(L.rCore * 1.16, 0.0055 * S, 8, 20);
    const ring2Mesh = makeMesh('gun_stabilizer_ring_2', ring2Geo, matSteel, false);
    ring2Mesh.rotation.x = 0.72;
    ring2Pivot.add(ring2Mesh);
    ring2Geo.dispose();

    // 5. Recoil Slide Pivot (-Z Prismatic) + Emitter Collar + 3 Radially Splayed Manipulator Prongs
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.emitterZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Watertight stepped emitter collar with recessed front bore pocket
    const collarGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rEmitter, -0.012 * S], [L.rEmitter * 1.06, 0.008 * S],
        [L.rEmitter * 1.02, 0.056 * S], [L.rEmitter * 0.86, 0.072 * S],
        [L.rEmitter * 0.58, 0.072 * S], [L.rEmitter * 0.54, 0.022 * S], [0, 0.022 * S]
    ], 20);
    const collarMesh = markNamedPart(makeMesh('gun_emitter_collar', collarGeo, matChassis));
    collarMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(collarMesh);
    collarGeo.dispose();

    // Copper Induction Coil Band around Emitter Collar
    const coilGeo = new THREE.TorusGeometry(L.rEmitter * 1.03, 0.009 * S, 8, 20);
    for (const [ci, cz] of [0.022 * S, 0.044 * S].entries()) {
        const coil = makeMesh(`gun_induction_coil_${ci}`, coilGeo, matBrass);
        coil.position.set(0, 0, cz);
        recoilPivot.add(coil);
    }
    coilGeo.dispose();

    // Central recessed magnetic lens ring inside collar (never blocks +Z bore corridor)
    const lensGeo = new THREE.TorusGeometry(L.rEmitter * 0.42, 0.008 * S, 8, 18);
    const lensRing = makeMesh('gun_emitter_lens_ring', lensGeo, matCore, false);
    lensRing.position.set(0, 0, 0.032 * S);
    recoilPivot.add(lensRing);
    lensGeo.dispose();

    // 3 Sculpted Articulated Physics Manipulator Prongs (90°, 210°, 330° — Clear Central Bore)
    const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const ang = (Math.PI * 0.5) + i * (Math.PI * 2 / 3);
        const prongGroup = markNamedPart(makeGroup(`gun_emitter_prong_${i}`));
        prongGroup.rotation.z = ang;

        const rBase = L.rEmitter * 0.88;
        const rElbow = L.prongRad;
        const rTip = Math.max(0.056 * S, L.prongRad * 0.72);
        const zElbow = L.prongLen * 0.48;
        const zTip = L.prongLen;

        // Knuckle bracket embedded into collar
        const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.052 * S, 0.008 * S, 2, 2.4));
        const knuckle = makeMesh(`gun_prong_knuckle_${i}`, knuckleGeo, matFrame);
        knuckle.position.set(rBase, 0, 0.034 * S);
        prongGroup.add(knuckle);
        knuckleGeo.dispose();

        // Lower splayed strut arm
        makeStrutBetween(
            `gun_prong_lower_${i}`,
            [rBase, 0, 0.038 * S],
            [rElbow, 0, zElbow],
            [0.016 * S, 0.014 * S],
            matSteel,
            { embed: 0.010 * S, radialSeg: 8, parent: prongGroup }
        );

        // Elbow hinge joint + brass pivot bolt
        const elbowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.036 * S, 0.008 * S, 2, 2.4));
        const elbow = makeMesh(`gun_prong_elbow_${i}`, elbowGeo, matChassis);
        elbow.position.set(rElbow, 0, zElbow);
        prongGroup.add(elbow);
        elbowGeo.dispose();

        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`gun_prong_bolt_${i}_${sy > 0 ? 'a' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(rElbow, sy * 0.019 * S, zElbow);
            prongGroup.add(bolt);
        }

        // Upper inward-angled emitter claw
        makeStrutBetween(
            `gun_prong_upper_${i}`,
            [rElbow, 0, zElbow],
            [rTip, 0, zTip],
            [0.014 * S, 0.010 * S],
            matSteel,
            { embed: 0.010 * S, radialSeg: 8, parent: prongGroup }
        );

        // Claw tip emitter shoe + glowing field diode
        const tipShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.032 * S, 0.006 * S, 2, 2.4));
        const tipShoe = makeMesh(`gun_prong_tip_${i}`, tipShoeGeo, matFrame);
        tipShoe.position.set(rTip, 0, zTip);
        prongGroup.add(tipShoe);
        tipShoeGeo.dispose();

        const diode = makeMesh(`gun_prong_diode_${i}`, diodeGeo, matCore, false);
        diode.position.set(rTip - 0.012 * S, 0, zTip + 0.006 * S);
        prongGroup.add(diode);

        recoilPivot.add(prongGroup);
    }
    diodeGeo.dispose();
    boltGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.008 * S, 0.215 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, 0.105 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    const totalLenZ = L.muzzleZ + 0.26 * S;
    addCollider({
        name: 'col_gun_body',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.barrelY, (L.muzzleZ - 0.26 * S) * 0.5],
        radius: Math.max(L.recW * 0.55, L.prongRad * 0.85),
        height: totalLenZ,
        axis: 'z',
        layer: 'equipment'
    });
    addCollider({
        name: 'col_gun_grip',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.015 * S, 0.010 * S],
        halfExtents: [0.036 * S, 0.078 * S, 0.056 * S],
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