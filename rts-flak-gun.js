// Asset: rts_flak_gun | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical anti-aircraft flak turret on an octagonal reinforced bunker plinth with 360° yaw, elevated barrel pitch, recoil slide, and coupled hydraulic pistons.
// Supports twin/quad barrel arrays, optional tracking radar & gun shield, and localized night-mode tactical beacons.

export const meta = {
    id: 'rts_flak_gun',
    name: 'RTS Flak Gun',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_aim', 'barrel_elevation', 'recoil_fire', 'night_beacon'],
    sceneTags: ['rts', 'flak', 'turret', 'anti_air', 'defense', 'military', 'base', 'cannon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_command', options: ['olive_command', 'desert_sand', 'arctic_slate', 'crimson_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'select', group: 'structure', default: 'quad', options: ['twin', 'quad'] },
        hasRadarAndShield: { type: 'boolean', group: 'structure', default: true },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quad Flak Battery', values: { colorway: 'olive_command', accentColor: '', barrelCount: 'quad', hasRadarAndShield: true, barrelLength: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Twin Flak', values: { colorway: 'desert_sand', accentColor: '', barrelCount: 'twin', hasRadarAndShield: false, barrelLength: 0.8, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy AA Fortress', values: { colorway: 'crimson_guard', accentColor: '', barrelCount: 'quad', hasRadarAndShield: true, barrelLength: 1.25, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Radar Watch', values: { colorway: 'arctic_slate', accentColor: '#00E5FF', barrelCount: 'quad', hasRadarAndShield: true, barrelLength: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long-Range Twin AA', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelCount: 'twin', hasRadarAndShield: true, barrelLength: 1.15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_bunker', 'rts_radar_dome', 'rts_power_generator', 'rts_missile_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_command', 'desert_sand', 'arctic_slate', 'crimson_guard'], 'olive_command');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = pick(options.barrelCount, ['twin', 'quad'], 'quad');
    const hasRadarAndShield = options.hasRadarAndShield !== undefined ? Boolean(options.hasRadarAndShield) : true;
    const barrelLength = clamp(options.barrelLength, 0.8, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasRadarAndShield, barrelLength, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_command: { armor: '#4F6846', trim: '#D4A24C', concrete: '#727A84', steel: '#3A414A', barrel: '#9BA6B2', glow: '#FF9E2C' },
        desert_sand: { armor: '#B89B6E', trim: '#C87D32', concrete: '#8E8577', steel: '#413D38', barrel: '#A6A29A', glow: '#FF9E2C' },
        arctic_slate: { armor: '#687C8E', trim: '#DCE4EC', concrete: '#8A96A2', steel: '#333C48', barrel: '#B8C4D0', glow: '#00E5FF' },
        crimson_guard: { armor: '#8E353E', trim: '#D4A24C', concrete: '#646A73', steel: '#30343B', barrel: '#9AA4B0', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_command;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.52 * S,
        plinthH: 0.34 * S,
        collarH: 0.14 * S,
        rPedestalBot: 1.08 * S,
        rPedestalTop: 0.88 * S,
        pedestalH: 0.86 * S,
        yawY: 1.32 * S,
        rSlew: 0.80 * S,
        deckW: 1.36 * S,
        deckH: 0.22 * S,
        deckD: 1.56 * S,
        trunnionRelY: 0.62 * S,
        trunnionRelZ: 0.08 * S,
        breechW: 0.66 * S,
        breechH: 0.48 * S,
        breechD: 0.88 * S,
        barrelLen: 1.72 * barrelLength * S,
        rBarrel: 0.068 * S,
        muzzleZ: (0.42 + 1.72 * barrelLength) * S,
        recoilStroke: 0.26 * S,
        pitchPreviewRad: -0.42
    });

    const matConcrete = makeMat('mat_flak_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_flak_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.38, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_flak_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86
    });
    const matSlewGear = makeMat('mat_flak_slew_gear', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBarrel = makeMat('mat_flak_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_flak_brass', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_flak_rubber', 'secondary_trim', {
        color: '#2A2E35', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_flak_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_flak_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_flak_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 28, 0);
            ctx2d.lineTo(i - 44, h);
            ctx2d.lineTo(i - 72, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(28, 42, w - 56, h - 84);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(34, 48, w - 68, h - 96);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FLAK-88', w * 0.5, h * 0.5, w - 96);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });

    const matEmblemDecal = makeCanvasDecal('mat_flak_emblem_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.10, h * 0.5); ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.moveTo(w * 0.68, h * 0.5); ctx2d.lineTo(w * 0.90, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.10); ctx2d.lineTo(w * 0.5, h * 0.32);
        ctx2d.moveTo(w * 0.5, h * 0.68); ctx2d.lineTo(w * 0.5, h * 0.90);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AA-4', w * 0.5, h * 0.52, w * 0.54);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_command;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_brass) matByName.mat_flak_brass.color.set(p.trim);
        if (matByName.mat_flak_concrete) matByName.mat_flak_concrete.color.set(p.concrete);
        if (matByName.mat_flak_steel) matByName.mat_flak_steel.color.set(p.steel);
        if (matByName.mat_flak_slew_gear) matByName.mat_flak_slew_gear.color.set(p.steel);
        if (matByName.mat_flak_barrel) matByName.mat_flak_barrel.color.set(p.barrel);
        if (matByName.mat_flak_glow) {
            matByName.mat_flak_glow.color.set(g);
            setDayEmissive(matByName.mat_flak_glow, g, 0.25);
            setNightEmissive(matByName.mat_flak_glow, g, 1.55);
        }
    });

    // ---- 1. Stationary Reinforced Bunker Plinth & Pedestal (All <= yawY - 0.08*S) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.035 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthBase = markNamedPart(makeMesh('flak_plinth_base', plinthGeo, matConcrete));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const collarPts = octPts.map(([x, z]) => [x * 0.84, z * 0.84]);
    const collarGeo = makeBeveledExtrude(collarPts, L.collarH, 0.024 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const plinthCollar = makeMesh('flak_plinth_collar', collarGeo, matSteel);
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.44, 0);
    animGroup.add(plinthCollar);
    collarGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.52 * S, 0.44 * S, 0.03 * S, 2, 2.45, 0.82));
    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const bx = Math.cos(ang) * (L.rPedestalBot + 0.08 * S);
        const bz = Math.sin(ang) * (L.rPedestalBot + 0.08 * S);
        const buttress = makeMesh(`flak_buttress_${i + 1}`, buttressGeo, matConcrete);
        buttress.position.set(bx, L.plinthH + 0.24 * S, bz);
        buttress.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(buttress);

        const bolt = makeMesh(`flak_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rPlinth * 0.88), L.plinthH + 0.035 * S, Math.sin(ang) * (L.rPlinth * 0.88));
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    const pedBaseY = L.plinthH + L.collarH - 0.04 * S;
    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestalBot, 0],
        [L.rPedestalBot, 0.08 * S],
        [L.rPedestalTop + 0.04 * S, L.pedestalH - 0.14 * S],
        [L.rPedestalTop + 0.10 * S, L.pedestalH - 0.10 * S],
        [L.rPedestalTop + 0.10 * S, L.pedestalH],
        [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('flak_pedestal_drum', pedGeo, matArmor));
    pedestal.position.set(0, pedBaseY, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const maintHatch = markNamedPart(makeMesh('flak_maint_hatch', makeRecessedPanel(0.58 * S, 0.42 * S, 0.16 * S, 0.05 * S, 0.05 * S, 0.015 * S), matSteel));
    mountOnBounds(maintHatch, pedestal, '+z', 0.025 * S, [0, -0.04 * S, 0], animGroup);
    mountSurfaceDecal('flak_hatch_decal', maintHatch, matHazardDecal, [0.44 * S, 0.26 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const powerBox = makeMesh('flak_power_box', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.28 * S, 0.025 * S, 2, 2.5)), matSteel);
    powerBox.position.set(0.28 * S, L.plinthH + 0.22 * S, -L.rPedestalBot - 0.06 * S);
    animGroup.add(powerBox);

    const cableGeo = makeTaperedTube([
        [0.06 * S, L.plinthH + 0.22 * S, -L.rPedestalBot - 0.06 * S],
        [-0.22 * S, L.plinthH + 0.14 * S, -L.rPedestalBot - 0.18 * S],
        [-0.46 * S, L.plinthH + 0.08 * S, -L.rPedestalBot + 0.04 * S]
    ], 0.036 * S, 10, 8);
    animGroup.add(makeMesh('flak_power_cable', cableGeo, matRubber));
    cableGeo.dispose();

    // ---- 2. 360° Rotary Turret Yaw Pivot ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.45), 0.12 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('flak_slew_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, 0.06 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const deckY = 0.20 * S;
    const turretDeck = markNamedPart(makeMesh('flak_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.45)), matArmor));
    turretDeck.position.set(0, deckY, -0.06 * S);
    turretYaw.add(turretDeck);

    // Twin U-shaped armored trunnion cheeks
    const cheekPts = [
        [-0.46 * S, 0],
        [0.42 * S, 0],
        [0.34 * S, 0.56 * S],
        [0.18 * S, 0.68 * S],
        [-0.14 * S, 0.68 * S],
        [-0.42 * S, 0.44 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.15 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.03 * S], [0.07 * S, 0.05 * S], [0, 0.05 * S]], 12);
    capGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`flak_trunnion_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
        cheek.position.set(sgn * 0.44 * S, deckY + 0.04 * S, L.trunnionRelZ);
        turretYaw.add(cheek);

        const cap = makeMesh(`flak_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(sgn * 0.52 * S, L.trunnionRelY, L.trunnionRelZ);
        if (sgn < 0) cap.rotation.y = Math.PI;
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Rear counterweight bustle & radiator fins (strong back-3/4 silhouette)
    const bustle = markNamedPart(makeMesh('flak_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.62 * S, 0.58 * S, 0.045 * S, 2, 2.45, 0.92)), matArmor));
    bustle.position.set(0, deckY + 0.36 * S, -0.68 * S);
    turretYaw.add(bustle);
    mountSurfaceDecal('flak_bustle_decal', bustle, matEmblemDecal, [0.42 * S, 0.42 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const finGeo = makeRoundedBox(0.84 * S, 0.045 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`flak_rad_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, deckY + 0.68 * S + f * 0.075 * S, -0.66 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    // Hero Asymmetry Left (+X): Armored rotary ammo feed drum & brass feed chute
    const rDrum = 0.28 * S;
    const drumGeo = makeLatheProfile([[0, -0.16 * S], [rDrum, -0.16 * S], [rDrum, 0.16 * S], [0, 0.16 * S]], 16);
    drumGeo.rotateZ(-Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('flak_ammo_drum', drumGeo, matArmor));
    ammoDrum.position.set(0.76 * S, deckY + 0.42 * S, -0.10 * S);
    turretYaw.add(ammoDrum);
    drumGeo.dispose();

    const drumCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.11 * S, 0.06 * S], [0, 0.06 * S]], 12);
    drumCapGeo.rotateZ(-Math.PI * 0.5);
    const ammoCap = makeMesh('flak_ammo_cap', drumCapGeo, matBrass);
    ammoCap.position.set(0.91 * S, deckY + 0.42 * S, -0.10 * S);
    turretYaw.add(ammoCap);
    drumCapGeo.dispose();

    const ammoChute = makeMesh('flak_ammo_chute', makeRoundedBox(0.32 * S, 0.16 * S, 0.24 * S, 0.02 * S, 1, 2.5), matBrass);
    ammoChute.position.set(0.56 * S, deckY + 0.44 * S, -0.06 * S);
    turretYaw.add(ammoChute);

    // Hero Asymmetry Right (-X): Armored optic fire-control rangefinder & status beacon
    const opticBox = markNamedPart(makeMesh('flak_optic_box', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.34 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matSteel));
    opticBox.position.set(-0.74 * S, deckY + 0.44 * S, 0.02 * S);
    turretYaw.add(opticBox);

    const opticLensGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.08 * S, 0.08 * S], [0, 0.08 * S]], 14);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('flak_optic_lens', opticLensGeo, matGlass, false);
    opticLens.position.set(-0.74 * S, deckY + 0.44 * S, 0.23 * S);
    turretYaw.add(opticLens);
    opticLensGeo.dispose();

    const opticCore = makeMesh('flak_optic_core', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
    opticCore.position.set(-0.74 * S, deckY + 0.44 * S, 0.22 * S);
    turretYaw.add(opticCore);

    const beaconBase = makeMesh('flak_beacon_base', makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.05 * S], [0.06 * S, 0.08 * S], [0, 0.08 * S]], 10), matSteel);
    beaconBase.position.set(-0.42 * S, deckY + 0.67 * S, -0.72 * S);
    const beaconDome = makeMesh('flak_beacon_dome', new THREE.SphereGeometry(0.072 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.42 * S, deckY + 0.77 * S, -0.72 * S);
    turretYaw.add(beaconBase, beaconDome);

    if (hasRadarAndShield) {
        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [-0.74 * S, deckY + 0.64 * S, -0.02 * S], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const mastGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.26 * S], [0, 0.26 * S]], 10);
        radarPivot.add(makeMesh('flak_radar_mast', mastGeo, matSteel));
        mastGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.30 * S, 0.10 * S],
            [0.32 * S, 0.14 * S], [0.27 * S, 0.15 * S], [0.14 * S, 0.07 * S], [0, 0.05 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.42);
        const radarDish = markNamedPart(makeMesh('flak_radar_dish', dishGeo, matArmor));
        radarDish.position.set(0, 0.34 * S, -0.04 * S);
        radarPivot.add(radarDish);
        dishGeo.dispose();

        const radarHorn = makeMesh('flak_radar_horn', new THREE.SphereGeometry(0.048 * S, 8, 8), matGlow, false);
        radarHorn.position.set(0, 0.38 * S, 0.14 * S);
        radarPivot.add(radarHorn);

        const spareAmmo = makeMesh('flak_spare_ammo_box', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.38 * S, 0.025 * S, 2, 2.5)), matArmor);
        spareAmmo.position.set(-0.74 * S, deckY + 0.22 * S, -0.46 * S);
        turretYaw.add(spareAmmo);
    }

    // ---- 3. Barrel Pitch Pivot & Anti-Air Elevation Offset ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionRelY, L.trunnionRelZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
    }));
    const pitchOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [L.pitchPreviewRad, 0, 0], pos: [0, 0, 0] });

    const breech = markNamedPart(makeMesh('flak_gun_breech', bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.04 * S, 2, 2.45)), matSteel));
    breech.position.set(0, 0, -0.04 * S);
    pitchOffset.add(breech);

    const topPlate = makeMesh('flak_breech_top_plate', makeRoundedBox(L.breechW * 0.84, 0.07 * S, L.breechD * 0.78, 0.018 * S, 1, 2.5), matArmor);
    topPlate.position.set(0, L.breechH * 0.5 + 0.02 * S, -0.06 * S);
    pitchOffset.add(topPlate);

    if (hasRadarAndShield) {
        const shieldPts = [
            [-0.64 * S, -0.26 * S],
            [0.64 * S, -0.26 * S],
            [0.54 * S, 0.46 * S],
            [-0.54 * S, 0.46 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.08 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 }));
        const gunShield = markNamedPart(makeMesh('flak_gun_shield', shieldGeo, matArmor));
        gunShield.position.set(0, 0.06 * S, 0.48 * S);
        gunShield.rotation.x = -0.18;
        pitchOffset.add(gunShield);
        shieldGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `flak_shield_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.30 * S, 0.14 * S, 0.24 * S],
                [sgn * 0.44 * S, 0.16 * S, 0.46 * S],
                0.026 * S, matSteel, { parent: pitchOffset, embed: 0.02 * S }
            );
        }
    }

    // Coupled telescoping hydraulic elevation pistons bridging turretYaw -> pitchOffset
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `flak_elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [sgn * 0.28 * S, deckY + 0.08 * S, 0.48 * S],
            pitchOffset, [sgn * 0.28 * S, -L.breechH * 0.42, 0.28 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matSteel, rod: matBarrel },
            { embed: 0.02 * S, maxStrokeRatio: 1.85 }
        );
    }

    // ---- 4. Recoil Prismatic Slide Pivot & Twin/Quad Flak Barrels ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', pitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const recoilSled = makeMesh('flak_recoil_sled', makeRoundedBox(L.breechW * 0.86, L.breechH * 0.72, 0.36 * S, 0.025 * S, 2, 2.5), matSteel);
    recoilSled.position.set(0, 0, 0.46 * S);
    recoilPivot.add(recoilSled);

    const recupGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.62 * S], [0.045 * S, 0.66 * S], [0, 0.66 * S]], 10);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const recup = makeMesh(`flak_recup_${sgn > 0 ? 'l' : 'r'}`, recupGeo, matBrass);
        recup.position.set(sgn * 0.20 * S, -0.18 * S, 0.38 * S);
        recoilPivot.add(recup);
    }
    recupGeo.dispose();

    const barrelOffsets = barrelCount === 'quad'
        ? [[-0.17 * S, 0.13 * S], [0.17 * S, 0.13 * S], [-0.17 * S, -0.11 * S], [0.17 * S, -0.11 * S]]
        : [[-0.18 * S, 0.03 * S], [0.18 * S, 0.03 * S]];

    const bLen = L.barrelLen;
    const rB = L.rBarrel;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [rB * 1.45, 0],
        [rB * 1.45, bLen * 0.24],
        [rB * 1.15, bLen * 0.27],
        [rB * 0.92, bLen * 0.84],
        [rB * 1.05, bLen * 0.86],
        [rB * 1.52, bLen * 0.96],
        [rB * 1.52, bLen],
        [rB * 0.78, bLen],
        [0, bLen * 0.93]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const jacketGeo = makeLatheProfile([
        [0, 0],
        [rB * 1.62, 0],
        [rB * 1.62, 0.14 * S],
        [rB * 1.38, 0.16 * S],
        [rB * 1.38, 0.24 * S],
        [rB * 1.62, 0.26 * S],
        [rB * 1.62, 0.38 * S],
        [0, 0.38 * S]
    ], 12);
    jacketGeo.rotateX(Math.PI * 0.5);

    for (let bi = 0; bi < barrelOffsets.length; bi++) {
        const [bx, by] = barrelOffsets[bi];
        const bMesh = markNamedPart(makeMesh(`flak_barrel_${bi + 1}`, barrelGeo, matBarrel));
        bMesh.position.set(bx, by, 0.42 * S);
        recoilPivot.add(bMesh);

        const jMesh = makeMesh(`flak_cooling_jacket_${bi + 1}`, jacketGeo, matSteel);
        jMesh.position.set(bx, by, 0.58 * S);
        recoilPivot.add(jMesh);
    }
    barrelGeo.dispose();
    jacketGeo.dispose();

    const clampH = barrelCount === 'quad' ? 0.38 * S : 0.18 * S;
    const clampY = barrelCount === 'quad' ? 0.01 * S : 0.03 * S;
    const barrelClamp = makeMesh('flak_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, clampH, 0.14 * S, 0.025 * S, 2, 2.5)), matArmor);
    barrelClamp.position.set(0, clampY, 0.42 * S + bLen * 0.52);
    recoilPivot.add(barrelClamp);

    // ---- 5. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, clampY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYaw, [0, deckY + 0.88 * S, -0.66 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthBase, pedestal], { name: 'col_flak_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, bustle], { name: 'col_flak_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([breech, barrelClamp], { name: 'col_flak_barrels', type: 'box', parentNode: pitchOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}