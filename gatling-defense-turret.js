// Asset: gatling_defense_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'gatling_defense_turret',
    name: 'Gatling Defense Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_weapon', 'recoil_action', 'night_beacon'],
    sceneTags: ['turret', 'gatling', 'tower_defense', 'defense', 'military', 'rotary', 'bunker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_olive', options: ['fortress_olive', 'vanguard_cobalt', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasBlastShieldAndRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fortress Olive Mk-VI', values: { colorway: 'fortress_olive', accentColor: '', barrelCount: 6, hasBlastShieldAndRadar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light 4-Barrel Sentry', values: { colorway: 'hazard_amber', accentColor: '', barrelCount: 4, hasBlastShieldAndRadar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Barrel Bastion', values: { colorway: 'vanguard_cobalt', accentColor: '', barrelCount: 8, hasBlastShieldAndRadar: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Watch Sentinel', values: { colorway: 'fortress_olive', accentColor: '#00E5FF', barrelCount: 6, hasBlastShieldAndRadar: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Patrol Mount', values: { colorway: 'vanguard_cobalt', accentColor: '#FF9E2C', barrelCount: 6, hasBlastShieldAndRadar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['missile_defense_battery', 'radar_command_bunker', 'barricade_energy_wall', 'ammo_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_olive', 'vanguard_cobalt', 'hazard_amber'], 'fortress_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 4, 8, 6);
    const hasBlastShieldAndRadar = options.hasBlastShieldAndRadar !== undefined ? Boolean(options.hasBlastShieldAndRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasBlastShieldAndRadar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fortress_olive: { armor: '#4E6248', trim: '#343B42', concrete: '#777F88', steel: '#B4C0CC', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#E5A93B' },
        vanguard_cobalt: { armor: '#355D8A', trim: '#2E3540', concrete: '#727A86', steel: '#BCC8D4', brass: '#D6AE58', glow: '#00E5FF', stripe: '#38B6FF' },
        hazard_amber: { armor: '#C9852C', trim: '#30343B', concrete: '#6F757D', steel: '#B6C0CA', brass: '#DFB054', glow: '#FF3B6B', stripe: '#262A30' }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelCount,
        rPlinth: 1.38 * S,
        plinthH: 0.24 * S,
        rCurb: 1.18 * S,
        curbH: 0.16 * S,
        shaftW: 1.44 * S,
        shaftH: 1.14 * S,
        shaftD: 1.44 * S,
        shaftBotY: 0.38 * S,
        rSlew: 0.66 * S,
        slewH: 0.18 * S,
        yawY: 1.68 * S,
        trunnionLocalY: 0.44 * S,
        cradleInnerHalfW: 0.33 * S,
        breechW: 0.58 * S,
        breechH: 0.46 * S,
        breechD: 0.68 * S,
        rCluster: 0.155 * S,
        rBarrel: 0.038 * S,
        barrelLen: 1.18 * S,
        recoilStroke: 0.12 * S,
        rDrum: 0.24 * S,
        rDish: 0.22 * S
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.40, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.38, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: '#2A2E35', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matOptic = makeMat('mat_turret_optic', 'glass_clear', {
        color: '#7FD8F5', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.28);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    const makeOctagonPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = Math.PI / 8 + i * (Math.PI / 4);
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.028 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.06 * S }));
    const plinthMesh = markNamedPart(makeMesh('turret_concrete_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const curbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rCurb), L.curbH, 0.022 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.05 * S }));
    const curbMesh = markNamedPart(makeMesh('turret_curb_ring', curbGeo, matTrim));
    curbMesh.position.set(0, L.plinthH + L.curbH * 0.5 - 0.015 * S, 0);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const footGeo = makeRoundedBox(0.32 * S, 0.14 * S, 0.36 * S, 0.024 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI / 4 + i * (Math.PI / 2);
        const fx = Math.cos(ang) * (L.rPlinth * 0.84);
        const fz = Math.sin(ang) * (L.rPlinth * 0.84);
        const foot = makeMesh(`turret_anchor_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(fx, L.plinthH + 0.04 * S, fz);
        foot.rotation.y = -ang + Math.PI / 2;
        const bolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(fx, L.plinthH + 0.115 * S, fz);
        bolt.rotation.y = -ang + Math.PI / 2;
        animGroup.add(foot, bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.12 * S, 2, 2.4, 0.88));
    const shaftMesh = markNamedPart(makeMesh('turret_pedestal_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressPts = [
        [-0.04 * S, 0],
        [0.34 * S, 0],
        [0.34 * S, 0.16 * S],
        [0.06 * S, 0.72 * S],
        [-0.04 * S, 0.72 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.18 * S, 0.018 * S, { axis: 'x', bevelSegments: 1, cornerRadius: 0.02 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI / 4 + i * (Math.PI / 2);
        const buttress = makeMesh(`turret_buttress_${i + 1}`, buttressGeo, matConcrete);
        buttress.position.set(Math.cos(ang) * (L.shaftW * 0.44), L.shaftBotY - 0.02 * S, Math.sin(ang) * (L.shaftD * 0.44));
        buttress.rotation.y = -ang + Math.PI / 2;
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const hatchGeo = makeRecessedPanel(0.64 * S, 0.68 * S, 0.14 * S, 0.065 * S, 0.075 * S, 0.014 * S);
    const hatchMesh = markNamedPart(makeMesh('turret_access_hatch', hatchGeo, matTrim));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.015 * S, [0, -0.06 * S, 0], animGroup);

    const matHazardDecal = makeCanvasDecal('mat_turret_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let s = -w; s < w * 2; s += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(s, h - 88);
            ctx2d.lineTo(s + 28, h - 88);
            ctx2d.lineTo(s + 8, h);
            ctx2d.lineTo(s - 20, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DEF-06', w * 0.5, 118, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('GATLING UNIT', w * 0.5, 174, w - 72);
        ctx2d.fillStyle = '#9BA6B2';
        ctx2d.fillRect(w * 0.22, 205, w * 0.56, 12);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.14 });
    mountSurfaceDecal('turret_hatch_stencil', hatchMesh, matHazardDecal, [0.46 * S, 0.48 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearBox = makeMesh('turret_rear_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.52 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matTrim);
    mountOnBounds(rearBox, shaftMesh, '-z', 0.02 * S, [0, -0.08 * S, 0], animGroup);

    const finGeo = makeRoundedBox(0.54 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`turret_rear_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.shaftBotY + 0.36 * S + f * 0.11 * S, -(L.shaftD * 0.5 + 0.16 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        const conduitGeo = makeTaperedTube([
            [sx * 0.22 * S, L.shaftBotY + 0.24 * S, -(L.shaftD * 0.5 + 0.10 * S)],
            [sx * 0.28 * S, L.shaftBotY + 0.14 * S, -(L.shaftD * 0.5 + 0.22 * S)],
            [sx * 0.32 * S, L.plinthH + 0.06 * S, -(L.shaftD * 0.5 + 0.18 * S)]
        ], 0.036 * S, 10, 8);
        animGroup.add(makeMesh(`turret_power_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matRubber));
        conduitGeo.dispose();
    }

    const ammoCrate = makeMesh('turret_base_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.30 * S, 0.52 * S, 0.024 * S, 2, 2.5)), matTrim);
    ammoCrate.position.set(-0.84 * S, L.plinthH + L.curbH + 0.13 * S, 0.12 * S);
    ammoCrate.rotation.y = 0.08;
    const crateStrap = makeMesh('turret_crate_strap', makeRoundedBox(0.40 * S, 0.32 * S, 0.08 * S, 0.012 * S, 1, 2.6), matBrass);
    crateStrap.position.set(-0.84 * S, L.plinthH + L.curbH + 0.13 * S, 0.12 * S);
    crateStrap.rotation.y = 0.08;
    animGroup.add(ammoCrate, crateStrap);

    const slewBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew + 0.08 * S, 0],
        [L.rSlew + 0.08 * S, 0.06 * S],
        [L.rSlew, 0.08 * S],
        [L.rSlew, L.slewH],
        [0, L.slewH]
    ], 24);
    const slewBase = markNamedPart(makeMesh('turret_slew_collar', slewBaseGeo, matTrim));
    slewBase.position.set(0, L.shaftBotY + L.shaftH - 0.02 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    const slewGearGeo = makeBeveledExtrude(makeCogPoints(20, L.rSlew + 0.055 * S, L.rSlew - 0.01 * S, 0.45), 0.065 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const slewGear = makeMesh('turret_slew_gear', slewGearGeo, matSteel);
    slewGear.position.set(0, L.shaftBotY + L.shaftH + 0.08 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew + 0.04 * S, 0],
        [L.rSlew + 0.06 * S, 0.07 * S],
        [L.rSlew - 0.04 * S, 0.13 * S],
        [0, 0.13 * S]
    ], 20);
    const yawDeck = markNamedPart(makeMesh('turret_yaw_deck', deckGeo, matArmor));
    turretYaw.add(yawDeck);
    deckGeo.dispose();

    const cheekPts = [
        [-0.36 * S, 0.08 * S],
        [0.36 * S, 0.08 * S],
        [0.24 * S, L.trunnionLocalY + 0.18 * S],
        [-0.22 * S, L.trunnionLocalY + 0.18 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.13 * S, 0.018 * S, { axis: 'x', bevelSegments: 1, cornerRadius: 0.03 * S }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.04 * S], [0, 0.04 * S]], 14);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matTrim));
        cheek.position.set(sgn * (L.cradleInnerHalfW + 0.065 * S), 0, 0.02 * S);
        const cap = makeMesh(`turret_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
        cap.position.set(sgn * (L.cradleInnerHalfW + 0.145 * S), L.trunnionLocalY, 0.04 * S);
        turretYaw.add(cheek, cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.46 * S, 0.62 * S, 0.045 * S, 2, 2.45, 0.92));
    const bustleMesh = markNamedPart(makeMesh('turret_rear_bustle', bustleGeo, matArmor));
    bustleMesh.position.set(0, 0.34 * S, -0.44 * S);
    turretYaw.add(bustleMesh);

    const bustleVent = makeMesh('turret_bustle_vent', makeRecessedPanel(0.56 * S, 0.24 * S, 0.08 * S, 0.04 * S, 0.045 * S, 0.01 * S, { upAxis: '-z' }), matTrim);
    mountOnBounds(bustleVent, bustleMesh, '-z', 0.012 * S, [0, 0, 0], turretYaw);

    const coreBarGeo = makeRoundedBox(0.055 * S, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const bar = makeMesh(`turret_power_core_${sgn > 0 ? 'l' : 'r'}`, coreBarGeo, matGlow, false);
        bar.position.set(sgn * 0.36 * S, 0.34 * S, -0.755 * S);
        turretYaw.add(bar);
    }
    coreBarGeo.dispose();

    const topHatch = makeMesh('turret_top_hatch', makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.04 * S], [0.20 * S, 0.07 * S], [0, 0.07 * S]
    ], 16), matTrim);
    topHatch.position.set(0, 0.56 * S, -0.42 * S);
    turretYaw.add(topHatch);

    const matTopInsignia = makeCanvasDecal('mat_turret_top_insignia', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16); ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.16, h * 0.5); ctx2d.lineTo(w * 0.84, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('turret_top_insignia_decal', topHatch, matTopInsignia, [0.34 * S, 0.34 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0.04 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.042 * S, 2, 2.45));
    const breechMesh = markNamedPart(makeMesh('turret_breech_receiver', breechGeo, matArmor));
    breechMesh.position.set(0, 0, 0.06 * S);
    barrelPitch.add(breechMesh);

    const opticBox = markNamedPart(makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.34 * S, 0.025 * S, 2, 2.5)), matTrim));
    opticBox.position.set(0, L.breechH * 0.5 + 0.08 * S, 0.10 * S);
    barrelPitch.add(opticBox);

    const opticLensGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0, 0.052 * S]], 14);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('turret_optic_lens', opticLensGeo, matOptic, false);
    opticLens.position.set(0, L.breechH * 0.5 + 0.08 * S, 0.255 * S);
    const opticRingGeo = new THREE.TorusGeometry(0.072 * S, 0.012 * S, 8, 16);
    const opticRing = makeMesh('turret_optic_reticle', opticRingGeo, matGlow, false);
    opticRing.position.set(0, L.breechH * 0.5 + 0.08 * S, 0.275 * S);
    barrelPitch.add(opticLens, opticRing);
    opticLensGeo.dispose();
    opticRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [sgn * 0.26 * S, 0.12 * S, 0.24 * S],
            barrelPitch, [sgn * 0.26 * S, -0.18 * S, 0.30 * S],
            [0.036 * S, 0.020 * S],
            { cylinder: matTrim, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );
    }

    if (hasBlastShieldAndRadar) {
        const shieldPts = [
            [-0.44 * S, -0.26 * S],
            [0.44 * S, -0.26 * S],
            [0.36 * S, 0.30 * S],
            [-0.36 * S, 0.30 * S]
        ];
        const shieldHole = [];
        for (let i = 0; i < 12; i++) {
            const a = i * (Math.PI * 2 / 12);
            shieldHole.push([Math.cos(a) * (L.rCluster + 0.075 * S), Math.sin(a) * (L.rCluster + 0.075 * S)]);
        }
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.065 * S, 0.016 * S, {
            axis: 'z', bevelSegments: 1, cornerRadius: 0.03 * S, holes: [shieldHole]
        }));
        const shieldMesh = markNamedPart(makeMesh('turret_blast_shield', shieldGeo, matArmor));
        shieldMesh.position.set(0, 0.02 * S, 0.42 * S);
        barrelPitch.add(shieldMesh);
        shieldGeo.dispose();

        const drumGeo = makeLatheProfile([
            [0, -0.20 * S],
            [L.rDrum, -0.20 * S],
            [L.rDrum, 0.20 * S],
            [0, 0.20 * S]
        ], 18);
        drumGeo.rotateX(Math.PI * 0.5);
        const ammoDrum = markNamedPart(makeMesh('turret_ammo_drum', drumGeo, matTrim));
        ammoDrum.position.set(0.64 * S, 0.34 * S, -0.12 * S);
        const drumCapGeo = makeLatheProfile([[0, -0.22 * S], [L.rDrum * 0.55, -0.22 * S], [L.rDrum * 0.55, 0.22 * S], [0, 0.22 * S]], 12);
        drumCapGeo.rotateX(Math.PI * 0.5);
        const drumCap = makeMesh('turret_ammo_drum_hub', drumCapGeo, matBrass);
        drumCap.position.set(0.64 * S, 0.34 * S, -0.12 * S);
        turretYaw.add(ammoDrum, drumCap);
        drumGeo.dispose();
        drumCapGeo.dispose();

        const chuteGeo = makeTaperedTube([
            [0.54 * S, 0.38 * S, -0.02 * S],
            [0.44 * S, 0.44 * S, 0.04 * S],
            [0.26 * S, 0.44 * S, 0.04 * S]
        ], 0.068 * S, 10, 8, { profile: 'rect', aspect: 0.55 });
        turretYaw.add(makeMesh('turret_ammo_feed_chute', chuteGeo, matBrass));
        chuteGeo.dispose();

        const radarPost = makeMesh('turret_radar_mast', makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.052 * S, 0.24 * S], [0, 0.24 * S]
        ], 12), matTrim);
        radarPost.position.set(-0.34 * S, 0.55 * S, -0.52 * S);
        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish * 0.55, 0.025 * S],
            [L.rDish, 0.09 * S],
            [L.rDish * 0.94, 0.105 * S],
            [L.rDish * 0.50, 0.045 * S],
            [0, 0.022 * S]
        ], 18);
        dishGeo.rotateX(Math.PI * 0.42);
        const radarDish = markNamedPart(makeMesh('turret_radar_dish', dishGeo, matSteel));
        radarDish.position.set(-0.34 * S, 0.80 * S, -0.50 * S);
        radarDish.rotation.y = 0.22;
        const dishFeed = makeMesh('turret_radar_feed', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.018 * S, 0.14 * S], [0, 0.15 * S]], 8), matBrass);
        dishFeed.position.set(-0.34 * S, 0.82 * S, -0.42 * S);
        dishFeed.rotation.x = Math.PI * 0.42;

        const antGeo = makeTaperedTube([
            [-0.38 * S, 0.54 * S, -0.66 * S],
            [-0.41 * S, 0.92 * S, -0.69 * S],
            [-0.42 * S, 1.24 * S, -0.71 * S]
        ], [0.022 * S, 0.012 * S, 0.008 * S], 8, 6);
        const antenna = makeMesh('turret_comms_antenna', antGeo, matTrim);
        const beacon = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        beacon.position.set(-0.42 * S, 1.26 * S, -0.71 * S);
        turretYaw.add(radarPost, radarDish, dishFeed, antenna, beacon);
        dishGeo.dispose();
        antGeo.dispose();
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.40 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    const shroudGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rCluster + 0.065 * S, -0.06 * S],
        [L.rCluster + 0.065 * S, 0.14 * S],
        [L.rCluster + 0.035 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 18);
    shroudGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('turret_recoil_shroud', shroudGeo, matTrim)));
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, 0.06 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 90, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleGeo = makeLatheProfile([
        [0, 0],
        [0.065 * S, 0],
        [0.058 * S, L.barrelLen * 0.88],
        [0.038 * S, L.barrelLen * 0.94],
        [0, L.barrelLen * 0.94]
    ], 12);
    spindleGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('turret_rotor_spindle', spindleGeo, matTrim));
    spindleGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.18, 0],
        [L.rBarrel * 1.18, 0.14 * S],
        [L.rBarrel, 0.18 * S],
        [L.rBarrel * 0.94, L.barrelLen - 0.12 * S],
        [L.rBarrel * 1.24, L.barrelLen - 0.09 * S],
        [L.rBarrel * 1.24, L.barrelLen],
        [L.rBarrel * 0.62, L.barrelLen],
        [0, L.barrelLen - 0.03 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);

    for (let b = 0; b < L.barrelCount; b++) {
        const ang = Math.PI / 2 + b * (2 * Math.PI / L.barrelCount);
        const bm = makeMesh(`turret_gatling_barrel_${b + 1}`, barrelGeo, matSteel);
        bm.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
        rotorPivot.add(bm);
    }
    barrelGeo.dispose();

    const clampPts = [];
    const lobeSegs = L.barrelCount * 4;
    for (let i = 0; i < lobeSegs; i++) {
        const ang = Math.PI / 2 + i * (2 * Math.PI / lobeSegs);
        const mod = (i % 4) === 0 ? 1.0 : ((i % 4) === 2 ? 0.78 : 0.91);
        const rr = (L.rCluster + L.rBarrel * 1.32) * mod;
        clampPts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
    }
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.012 * S }));
    for (const [ci, cz] of [[1, 0.34 * S], [2, 0.72 * S], [3, L.barrelLen - 0.18 * S]]) {
        const cm = makeMesh(`turret_barrel_clamp_${ci}`, clampGeo, ci === 3 ? matBrass : matTrim);
        cm.position.set(0, 0, cz);
        rotorPivot.add(cm);
    }
    clampGeo.dispose();

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYaw, [0, 0.63 * S, -0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, curbMesh, shaftMesh], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([yawDeck, bustleMesh], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([breechMesh, recoilPivot], { name: 'col_turret_barrels', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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