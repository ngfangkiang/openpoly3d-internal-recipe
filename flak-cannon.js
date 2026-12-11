// Asset: flak_cannon | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal reinforced bunker plinth + 4 outriggers + 360° rotary turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot (twin/quad flak barrels + telescoping elevation pistons).

export const meta = {
    id: 'flak_cannon',
    name: 'Flak Cannon',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'anti_air'],
    sceneTags: ['flak', 'cannon', 'turret', 'tower_defense', 'anti_air', 'artillery', 'rts_base'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'iron_sentinel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'select', group: 'structure', default: 'quad', options: ['twin', 'quad'] },
        barrelLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quad Flak Battery', values: { colorway: 'olive_drab', accentColor: '', barrelCount: 'quad', barrelLength: 1.55, hasArmorShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Twin AA', values: { colorway: 'desert_sand', accentColor: '', barrelCount: 'twin', barrelLength: 1.25, hasArmorShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Fortress Flak', values: { colorway: 'iron_sentinel', accentColor: '', barrelCount: 'quad', barrelLength: 1.85, hasArmorShield: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Radar Battery', values: { colorway: 'iron_sentinel', accentColor: '#FF9E2C', barrelCount: 'quad', barrelLength: 1.7, hasArmorShield: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Shielded Twin Autocannon', values: { colorway: 'desert_sand', accentColor: '#00E5FF', barrelCount: 'twin', barrelLength: 1.55, hasArmorShield: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['aa_radar_tower', 'flak_ammo_crate', 'concrete_bunker_wall', 'artillery_shell_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'iron_sentinel'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = pick(options.barrelCount, ['twin', 'quad'], 'quad');
    const barrelLength = clamp(options.barrelLength, 1.25, 1.85, 1.55);
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, barrelLength, hasArmorShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4F6347', trim: '#363D44', concrete: '#787E86', gunmetal: '#48505B', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#E5A93C' },
        desert_sand: { armor: '#C4A778', trim: '#53473C', concrete: '#968D80', gunmetal: '#4C525A', brass: '#CFA04A', glow: '#00E5FF', stripe: '#C9483B' },
        iron_sentinel: { armor: '#455163', trim: '#2A303A', concrete: '#676E78', gunmetal: '#5E6876', brass: '#D8A94E', glow: '#FF3B6B', stripe: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH: 0.22 * S,
        pedestalW: 1.22 * S,
        pedestalH: 0.86 * S,
        pedestalD: 1.22 * S,
        rSlew: 0.66 * S,
        slewH: 0.11 * S,
        yawY: 1.16 * S,
        rDeck: 0.86 * S,
        deckH: 0.14 * S,
        trunnionLocalY: 0.64 * S,
        cradleHalfW: 0.36 * S,
        barrelLen: barrelLength * S,
        rBarrel: (barrelCount === 'quad' ? 0.068 : 0.084) * S,
        rDrum: 0.19 * S,
        rWheel: 0.17 * S,
        recoilStroke: 0.22 * S,
        isQuad: barrelCount === 'quad' ? 1 : 0,
        shieldFlag: hasArmorShield ? 1 : 0
    });

    const matConcrete = makeMat('mat_flak_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_flak_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDarkIron = makeMat('mat_flak_iron', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGunmetal = makeMat('mat_flak_gunmetal', 'metal_hardware', {
        color: pal.gunmetal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_flak_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_flak_optic_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_flak_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_iron) matByName.mat_flak_iron.color.set(p.trim);
        if (matByName.mat_flak_concrete) matByName.mat_flak_concrete.color.set(p.concrete);
        if (matByName.mat_flak_gunmetal) matByName.mat_flak_gunmetal.color.set(p.gunmetal);
        if (matByName.mat_flak_brass) matByName.mat_flak_brass.color.set(p.brass);
        if (matByName.mat_flak_beacon) {
            matByName.mat_flak_beacon.color.set(g);
            setDayEmissive(matByName.mat_flak_beacon, g, 0.28);
            setNightEmissive(matByName.mat_flak_beacon, g, 1.55);
        }
    });

    const matStencilDecal = makeCanvasDecal('mat_flak_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 96, 0);
            ctx2d.lineTo(i * 96 + 44, 0);
            ctx2d.lineTo(i * 96 + 12, 88);
            ctx2d.lineTo(i * 96 - 32, 88);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 108, w - 40, h - 132);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 92px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AA-04', w * 0.5, h * 0.52, w - 80);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('FLAK BATTERY', w * 0.5, h * 0.76, w - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

    const matDialDecal = makeCanvasDecal('mat_flak_range_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#151920';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let a = 0; a < 12; a++) {
            const ang = (a / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.84, cy + Math.sin(ang) * r * 0.84);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.56, cy - r * 0.44);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });

    // ---- 1. Static Emplacement Base (Strictly below yawY for 360° sweep clearance) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI * 0.25);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('flak_concrete_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const pedBaseY = L.plinthH - 0.02 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.07 * S, 2, 2.45, 0.88));
    const pedestalMesh = markNamedPart(makeMesh('flak_armored_pedestal', pedGeo, matArmor));
    pedestalMesh.position.set(0, pedBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedestalMesh);
    pedGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.76 * S, 0], [0.78 * S, 0.04 * S], [0.74 * S, 0.11 * S], [0, 0.11 * S]
    ], 16);
    const baseCollar = makeMesh('flak_pedestal_collar', collarGeo, matDarkIron);
    baseCollar.position.set(0, L.plinthH - 0.01 * S, 0);
    animGroup.add(baseCollar);
    collarGeo.dispose();

    // 4 Stabilizer outriggers clamped strictly inside plinth footprint
    const padGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.02 * S, 2, 2.5);
    const jackGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.22 * S], [0.068 * S, 0.22 * S], [0.068 * S, 0.34 * S], [0, 0.34 * S]
    ], 12);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rPad = 1.06 * S;
        const pad = makeMesh(`flak_outrigger_pad_${i + 1}`, padGeo, matRubber);
        pad.position.set(ca * rPad, L.plinthH + 0.03 * S, sa * rPad);
        pad.rotation.y = -ang;
        const jack = makeMesh(`flak_outrigger_jack_${i + 1}`, jackGeo, matDarkIron);
        jack.position.set(ca * rPad, L.plinthH + 0.06 * S, sa * rPad);
        animGroup.add(pad, jack);
        makeStrutBetween(
            `flak_outrigger_arm_${i + 1}`,
            [ca * 0.54 * S, pedBaseY + 0.46 * S, sa * 0.54 * S],
            [ca * rPad, L.plinthH + 0.26 * S, sa * rPad],
            [0.085 * S, 0.065 * S], matDarkIron, { parent: animGroup, embed: 0.04 * S }
        );
    }
    padGeo.dispose();
    jackGeo.dispose();

    // Front recessed service hatch mounted proud of tapered pedestal
    const hatchGeo = makeRecessedPanel(0.54 * S, 0.46 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.015 * S);
    const frontHatch = markNamedPart(makeMesh('flak_service_hatch', hatchGeo, matDarkIron));
    mountOnBounds(frontHatch, pedestalMesh, '+z', 0.015 * S, [0, -0.06 * S, 0], animGroup);
    hatchGeo.dispose();
    mountSurfaceDecal('flak_hatch_stencil', frontHatch, matStencilDecal, [0.36 * S, 0.32 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Asymmetric low-profile power box + armored conduit (strictly below yawY - 0.10*S)
    const powerBox = markNamedPart(makeMesh('flak_power_box', makeRoundedBox(0.38 * S, 0.42 * S, 0.28 * S, 0.03 * S, 2, 2.5), matDarkIron));
    powerBox.position.set(-0.74 * S, L.plinthH + 0.20 * S, -0.58 * S);
    powerBox.rotation.y = 0.42;
    animGroup.add(powerBox);
    const conduitGeo = makeTaperedTube([
        [-0.64 * S, L.plinthH + 0.34 * S, -0.50 * S],
        [-0.56 * S, L.plinthH + 0.44 * S, -0.34 * S],
        [-0.44 * S, L.plinthH + 0.44 * S, -0.18 * S]
    ], 0.038 * S, 12, 8);
    animGroup.add(makeMesh('flak_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // Horizontal toothed brass slew gear ring
    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.89, 0.48), L.slewH, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('flak_slew_ring', slewGeo, matBrass));
    slewRing.position.set(0, L.yawY - L.slewH * 0.5, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // ---- 2. Rotary Turret Yaw Assembly (360° Yaw) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.72], [L.rDeck * 0.94, L.deckH], [0, L.deckH]
    ], 18);
    const turretDeck = markNamedPart(makeMesh('flak_turret_deck', deckGeo, matArmor));
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    // Twin U-cradle trunnion cheeks supporting barrel_pitch_pivot
    const cheekPts = [
        [-0.48 * S, 0.08 * S],
        [0.44 * S, 0.08 * S],
        [0.34 * S, L.trunnionLocalY + 0.16 * S],
        [-0.24 * S, L.trunnionLocalY + 0.18 * S],
        [-0.52 * S, 0.34 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`flak_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matGunmetal);
        cheek.position.set(sgn * (L.cradleHalfW + 0.06 * S), 0, 0);
        const cap = makeMesh(`flak_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matBrass);
        cap.position.set(sgn * (L.cradleHalfW + 0.12 * S), L.trunnionLocalY, 0.06 * S);
        turretYawPivot.add(cheek, cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear counterweight bustle + cooling louvers + stencil decal (rich back_34 & top_down detail)
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.54 * S, 0.54 * S, 0.05 * S, 2, 2.45, 0.92));
    const rearBustle = markNamedPart(makeMesh('flak_rear_bustle', bustleGeo, matArmor));
    rearBustle.position.set(0, L.deckH + 0.25 * S, -0.62 * S);
    turretYawPivot.add(rearBustle);
    bustleGeo.dispose();

    const louverGeo = makeRoundedBox(0.72 * S, 0.045 * S, 0.08 * S, 0.01 * S, 1, 2.6);
    for (let lv = 0; lv < 3; lv++) {
        const louver = makeMesh(`flak_bustle_louver_${lv + 1}`, louverGeo, matDarkIron);
        louver.position.set(0, L.deckH + 0.14 * S + lv * 0.11 * S, -0.90 * S);
        turretYawPivot.add(louver);
    }
    louverGeo.dispose();

    mountSurfaceDecal('flak_bustle_top_stencil', rearBustle, matStencilDecal, [0.46 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // Right-side (-X) Gunner Seat & Elevation Handwheel (Hero Asymmetry #1)
    const seatPost = makeMesh('flak_seat_post', makeRoundedBox(0.11 * S, 0.30 * S, 0.11 * S, 0.02 * S, 1, 2.5), matDarkIron);
    seatPost.position.set(-0.62 * S, L.deckH + 0.14 * S, -0.18 * S);
    const seatPad = markNamedPart(makeMesh('flak_gunner_seat', makeRoundedBox(0.32 * S, 0.09 * S, 0.34 * S, 0.03 * S, 2, 2.4), matRubber));
    seatPad.position.set(-0.62 * S, L.deckH + 0.31 * S, -0.18 * S);
    const seatBack = makeMesh('flak_gunner_backrest', makeRoundedBox(0.30 * S, 0.28 * S, 0.08 * S, 0.025 * S, 2, 2.4), matRubber);
    seatBack.position.set(-0.62 * S, L.deckH + 0.46 * S, -0.33 * S);
    seatBack.rotation.x = -0.16;
    turretYawPivot.add(seatPost, seatPad, seatBack);

    const wheelGroupX = -L.cradleHalfW - 0.19 * S;
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, 16);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    const elevWheel = markNamedPart(makeMesh('flak_elevation_wheel', wheelRimGeo, matBrass));
    elevWheel.position.set(wheelGroupX, L.trunnionLocalY - 0.14 * S, 0.12 * S);
    turretYawPivot.add(elevWheel);
    wheelRimGeo.dispose();
    const spokeGeo = makeRoundedBox(0.022 * S, L.rWheel * 1.9, 0.024 * S, 0.006 * S, 1, 2.6);
    const sp1 = makeMesh('flak_wheel_spoke_1', spokeGeo, matDarkIron);
    sp1.position.copy(elevWheel.position);
    const sp2 = makeMesh('flak_wheel_spoke_2', spokeGeo, matDarkIron);
    sp2.position.copy(elevWheel.position);
    sp2.rotation.x = Math.PI * 0.5;
    turretYawPivot.add(sp1, sp2);
    spokeGeo.dispose();

    // Left-side (+X) Optical Rangefinder Pod + Circular Gauge + Target-Lock Beacon (Hero Asymmetry #2)
    const opticHousing = markNamedPart(makeMesh('flak_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.34 * S, 0.46 * S, 0.04 * S, 2, 2.45)), matArmor));
    opticHousing.position.set(0.60 * S, L.deckH + 0.52 * S, -0.04 * S);
    turretYawPivot.add(opticHousing);
    makeStrutBetween('flak_optic_mast', [0.58 * S, L.deckH + 0.02 * S, -0.06 * S], [0.58 * S, L.deckH + 0.42 * S, -0.06 * S], 0.065 * S, matDarkIron, { parent: turretYawPivot, embed: 0.03 * S });

    const lensBezelGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.07 * S], [0.095 * S, 0.07 * S], [0.095 * S, 0.02 * S], [0, 0.02 * S]], 14);
    lensBezelGeo.rotateX(Math.PI * 0.5);
    const lensBezel = makeMesh('flak_optic_bezel', lensBezelGeo, matDarkIron);
    lensBezel.position.set(0.60 * S, L.deckH + 0.54 * S, 0.18 * S);
    const lensGlass = makeMesh('flak_optic_lens', new THREE.SphereGeometry(0.088 * S, 12, 8), matGlass, false);
    lensGlass.scale.set(1, 1, 0.45);
    lensGlass.position.set(0.60 * S, L.deckH + 0.54 * S, 0.21 * S);
    turretYawPivot.add(lensBezel, lensGlass);
    lensBezelGeo.dispose();

    const dialHousingGeo = makeLatheProfile([[0, -0.03 * S], [0.115 * S, -0.03 * S], [0.115 * S, 0.03 * S], [0, 0.03 * S]], 14);
    dialHousingGeo.rotateZ(-Math.PI * 0.5);
    const dialHousing = makeMesh('flak_range_dial_housing', dialHousingGeo, matBrass);
    dialHousing.position.set(0.75 * S, L.deckH + 0.52 * S, -0.04 * S);
    turretYawPivot.add(dialHousing);
    dialHousingGeo.dispose();
    mountSurfaceDecal('flak_range_dial_face', dialHousing, matDialDecal, [0.19 * S, 0.19 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    const beaconCap = makeMesh('flak_beacon_base', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 10), matDarkIron);
    beaconCap.position.set(0.60 * S, L.deckH + 0.68 * S, -0.10 * S);
    const beaconBulb = markNamedPart(makeMesh('flak_status_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false));
    beaconBulb.position.set(0.60 * S, L.deckH + 0.76 * S, -0.10 * S);
    turretYawPivot.add(beaconCap, beaconBulb);

    // Optional Sloped Armor Gun Shield + Bustle AA Radar Dish
    if (hasArmorShield) {
        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.78 * S, 0.085 * S, 0.025 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const shieldWing = markNamedPart(makeMesh(`flak_gun_shield_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matArmor));
            shieldWing.position.set(sgn * 0.56 * S, L.deckH + 0.44 * S, 0.52 * S);
            shieldWing.rotation.set(-0.26, -sgn * 0.24, 0);
            turretYawPivot.add(shieldWing);
            makeStrutBetween(`flak_shield_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.48 * S, L.deckH + 0.06 * S, 0.34 * S], [sgn * 0.56 * S, L.deckH + 0.38 * S, 0.50 * S], 0.032 * S, matDarkIron, { parent: turretYawPivot, embed: 0.025 * S });
        }
        wingGeo.dispose();

        const browShield = makeMesh('flak_shield_chin', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.26 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matArmor);
        browShield.position.set(0, L.deckH + 0.18 * S, 0.64 * S);
        browShield.rotation.x = -0.30;
        turretYawPivot.add(browShield);

        // Compact Bustle AA Radar Dish
        const radarStem = makeMesh('flak_radar_stem', makeRoundedBox(0.08 * S, 0.32 * S, 0.08 * S, 0.015 * S, 1, 2.5), matDarkIron);
        radarStem.position.set(-0.34 * S, L.deckH + 0.64 * S, -0.68 * S);
        const radarDishGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0.006 * S], [0.18 * S, 0.032 * S], [0.26 * S, 0.075 * S], [0.27 * S, 0.06 * S], [0.16 * S, 0.014 * S], [0, -0.02 * S]
        ], 14);
        radarDishGeo.rotateX(Math.PI * 0.5);
        const radarDish = markNamedPart(makeMesh('flak_radar_dish', radarDishGeo, matGunmetal));
        radarDish.position.set(-0.34 * S, L.deckH + 0.84 * S, -0.66 * S);
        radarDish.rotation.set(-0.38, 0.28, 0);
        const radarFeed = makeMesh('flak_radar_feed', makeLatheProfile([[0, 0], [0.035 * S, 0], [0.025 * S, 0.14 * S], [0, 0.15 * S]], 8), matBrass);
        radarFeed.rotation.x = Math.PI * 0.5;
        radarDish.add(radarFeed);
        turretYawPivot.add(radarStem, radarDish);
        radarDishGeo.dispose();
    }

    // ---- 3. Elevating Barrel Pitch Assembly + Coupled Telescoping Pistons ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0.06 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-0.42, 0, 0] });

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleHalfW * 1.76, 0.44 * S, 0.72 * S, 0.045 * S, 2, 2.45));
    const breechBlock = markNamedPart(makeMesh('flak_breech_cradle', breechGeo, matGunmetal));
    breechBlock.position.set(0, 0, -0.08 * S);
    barrelPitchOffset.add(breechBlock);
    breechGeo.dispose();

    // Coupled hydraulic elevation pistons across turret_yaw_pivot -> barrelPitchOffset
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `flak_elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot, [sgn * 0.24 * S, L.deckH + 0.08 * S, 0.44 * S],
            barrelPitchOffset, [sgn * 0.24 * S, -0.18 * S, 0.20 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matDarkIron, rod: matBrass },
            { embed: 0.025 * S, maxStrokeRatio: 1.5 }
        );
    }

    // Side cylindrical ammo drums (2 for twin, 4 for quad)
    const drumGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rDrum, -0.10 * S], [L.rDrum, 0.10 * S], [0, 0.10 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    const drumRimGeo = new THREE.TorusGeometry(L.rDrum * 0.74, 0.016 * S, 8, 14);
    drumRimGeo.rotateY(Math.PI * 0.5);
    const drumRows = barrelCount === 'quad' ? [-0.14 * S, 0.16 * S] : [0.02 * S];
    for (const [ri, dy] of drumRows.entries()) {
        for (const sgn of [-1, 1]) {
            const drum = makeMesh(`flak_ammo_drum_${sgn > 0 ? 'l' : 'r'}_${ri + 1}`, drumGeo, matArmor);
            drum.position.set(sgn * (L.cradleHalfW * 0.94 + 0.09 * S), dy, -0.06 * S);
            const rim = makeMesh(`flak_ammo_drum_rim_${sgn > 0 ? 'l' : 'r'}_${ri + 1}`, drumRimGeo, matBrass);
            rim.position.set(sgn * (L.cradleHalfW * 0.94 + 0.19 * S), dy, -0.06 * S);
            barrelPitchOffset.add(drum, rim);
        }
    }
    drumGeo.dispose();
    drumRimGeo.dispose();

    // ---- 4. Prismatic Recoil Assembly (Twin or Quad Flak Barrels) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0.24 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    const bLen = L.barrelLen;
    const rB = L.rBarrel;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [rB * 1.48, 0],
        [rB * 1.48, bLen * 0.24],
        [rB * 1.24, bLen * 0.26],
        [rB * 1.24, bLen * 0.42],
        [rB * 1.02, bLen * 0.45],
        [rB * 0.86, bLen * 0.88],
        [rB * 1.22, bLen * 0.90],
        [rB * 1.46, bLen],
        [rB * 1.12, bLen],
        [rB * 0.72, bLen * 0.92],
        [0, bLen * 0.92]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const bandGeo = makeLatheProfile([
        [0, 0], [rB * 1.32, 0], [rB * 1.32, 0.065 * S], [0, 0.065 * S]
    ], 12);
    bandGeo.rotateX(Math.PI * 0.5);

    const muzzleGlowGeo = new THREE.TorusGeometry(rB * 0.92, 0.014 * S, 8, 12);

    const barrelOffsets = barrelCount === 'quad'
        ? [[-0.145 * S, 0.125 * S], [0.145 * S, 0.125 * S], [-0.145 * S, -0.125 * S], [0.145 * S, -0.125 * S]]
        : [[-0.145 * S, 0], [0.145 * S, 0]];

    for (const [bi, [bx, by]] of barrelOffsets.entries()) {
        const bMesh = markNamedPart(makeMesh(`flak_barrel_${bi + 1}`, barrelGeo, matGunmetal));
        bMesh.position.set(bx, by, 0);
        const band = makeMesh(`flak_barrel_band_${bi + 1}`, bandGeo, matBrass);
        band.position.set(bx, by, bLen * 0.44);
        const mGlow = makeMesh(`flak_muzzle_glow_${bi + 1}`, muzzleGlowGeo, matGlow, false);
        mGlow.position.set(bx, by, bLen * 0.96);
        recoilPivot.add(bMesh, band, mGlow);
    }
    barrelGeo.dispose();
    bandGeo.dispose();
    muzzleGlowGeo.dispose();

    // Barrel stabilizer clamp aligned with barrel cluster
    const clampW = 0.44 * S;
    const clampH = barrelCount === 'quad' ? 0.40 * S : 0.22 * S;
    const barrelClamp = markNamedPart(makeMesh('flak_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, 0.11 * S, 0.03 * S, 2, 2.5)), matDarkIron));
    barrelClamp.position.set(0, 0, bLen * 0.40);
    recoilPivot.add(barrelClamp);

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, bLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_mount', turretYawPivot, [0.60 * S, L.deckH + 0.80 * S, -0.10 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthMesh, pedestalMesh], { name: 'col_flak_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, rearBustle], { name: 'col_flak_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_flak_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}