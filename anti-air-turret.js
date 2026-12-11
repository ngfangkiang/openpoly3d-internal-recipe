// Asset: anti_air_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15 defense_turret_rts) | Rig: rotary_mechanism
// Tactical vinyl-chibi anti-air flak turret with 360° yaw, articulated elevation & recoil slide

export const meta = {
    id: 'anti_air_turret',
    name: 'Anti-Air Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'anti_air'],
    sceneTags: ['turret', 'anti_air', 'tower_defense', 'military', 'radar', 'cannon', 'rts_base'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'olive_vanguard',
            options: ['olive_vanguard', 'arctic_aegis', 'desert_bastion', 'obsidian_sentinel']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'select', group: 'structure', default: 'quad', options: ['twin', 'quad'] },
        hasRadarDish: { type: 'boolean', group: 'structure', default: true },
        elevationDeg: { type: 'number', group: 'proportion', default: 24, min: 10, max: 45, step: 5 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Quad Flak Vanguard',
            values: { colorway: 'olive_vanguard', accentColor: '', barrelCount: 'quad', hasRadarDish: true, elevationDeg: 24, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Twin Bastion',
            values: { colorway: 'desert_bastion', accentColor: '', barrelCount: 'twin', hasRadarDish: false, elevationDeg: 15, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Arctic Battery',
            values: { colorway: 'arctic_aegis', accentColor: '#00E5FF', barrelCount: 'quad', hasRadarDish: true, elevationDeg: 35, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Watch Sentinel',
            values: { colorway: 'obsidian_sentinel', accentColor: '#FF9E2C', barrelCount: 'quad', hasRadarDish: true, elevationDeg: 30, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High-Angle Twin Radar',
            values: { colorway: 'arctic_aegis', accentColor: '#FF3B6B', barrelCount: 'twin', hasRadarDish: true, elevationDeg: 40, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['missile_battery_turret', 'radar_command_bunker', 'heavy_flak_emplacement', 'supply_ammo_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCogPoints, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        buildTelescopingPiston, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_vanguard', 'arctic_aegis', 'desert_bastion', 'obsidian_sentinel'], 'olive_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = pick(options.barrelCount, ['twin', 'quad'], 'quad');
    const hasRadarDish = options.hasRadarDish !== undefined ? Boolean(options.hasRadarDish) : true;
    const elevationDeg = clamp(options.elevationDeg, 10, 45, 24);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasRadarDish, elevationDeg, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_vanguard: { armor: '#4E6346', trim: '#323A3E', steel: '#B4C0CC', brass: '#D4A24C', concrete: '#727A84', glow: '#FF9E2C', stripe: '#E5B43C' },
        arctic_aegis: { armor: '#D6E0E8', trim: '#3C4A58', steel: '#B8C6D4', brass: '#5D8AA8', concrete: '#7E8A96', glow: '#00E5FF', stripe: '#2F6FD6' },
        desert_bastion: { armor: '#C4A476', trim: '#463E36', steel: '#A8B2BC', brass: '#C98A3A', concrete: '#8A8072', glow: '#FF9E2C', stripe: '#C93B4B' },
        obsidian_sentinel: { armor: '#343B46', trim: '#222730', steel: '#9BA8B8', brass: '#D4A24C', concrete: '#555C66', glow: '#FF3B6B', stripe: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH: 0.28 * S,
        pedestalW: 1.72 * S,
        pedestalD: 1.72 * S,
        pedestalH: 1.22 * S,
        pedestalTaper: 0.86,
        pedestalTopY: 1.48 * S,
        yawPivotY: 1.68 * S,
        rSlew: 0.78 * S,
        rDeck: 0.88 * S,
        deckH: 0.16 * S,
        cheekX: 0.58 * S,
        cheekThick: 0.16 * S,
        pitchLocalY: 0.76 * S,
        pitchLocalZ: 0.08 * S,
        mantletW: 0.88 * S,
        mantletH: 0.56 * S,
        mantletD: 0.68 * S,
        recoilLocalZ: 0.34 * S,
        recoilStroke: 0.22 * S,
        barrelLen: (barrelCount === 'quad' ? 1.88 : 2.02) * S,
        rBarrel: (barrelCount === 'quad' ? 0.064 : 0.082) * S,
        elevRad: THREE.MathUtils.degToRad(elevationDeg)
    });

    const matConcrete = makeMat('mat_aa_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_aa_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.40, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_aa_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.32, hdrMetalness: 0.58, microKind: 'metal'
    });
    const matSteel = makeMat('mat_aa_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_aa_slew_gear', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_aa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_aa_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.25, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_aa_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_aa_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 56);
            ctx2d.lineTo(i + 22, h - 56);
            ctx2d.lineTo(i - 8, h);
            ctx2d.lineTo(i - 30, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 88);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AA-04', w * 0.5, h * 0.34, w - 72);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('AIR DEFENSE', w * 0.5, h * 0.58, w - 72);
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.12 });

    const matTopStencil = makeCanvasDecal('mat_aa_top_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.14, h * 0.5);
        ctx2d.lineTo(w * 0.86, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLAK', w * 0.5, h * 0.84, w - 80);
    }, { width: 512, height: 512, roughness: 0.50, metalness: 0.10 });

    const matGaugeDecal = makeCanvasDecal('mat_aa_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E5B43C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aa_armor) matByName.mat_aa_armor.color.set(p.armor);
        if (matByName.mat_aa_trim) matByName.mat_aa_trim.color.set(p.trim);
        if (matByName.mat_aa_steel) matByName.mat_aa_steel.color.set(p.steel);
        if (matByName.mat_aa_slew_gear) matByName.mat_aa_slew_gear.color.set(p.steel);
        if (matByName.mat_aa_brass) matByName.mat_aa_brass.color.set(p.brass);
        if (matByName.mat_aa_concrete) matByName.mat_aa_concrete.color.set(p.concrete);
        if (matByName.mat_aa_beacon) {
            matByName.mat_aa_beacon.color.set(g);
            setDayEmissive(matByName.mat_aa_beacon, g, 0.35);
            setNightEmissive(matByName.mat_aa_beacon, g, 1.65);
        }
        if (matByName.mat_aa_gauge_decal) {
            setDayEmissive(matByName.mat_aa_gauge_decal, g, 0.25);
            setNightEmissive(matByName.mat_aa_gauge_decal, g, 1.25);
        }
    });

    // ---- 1. Static Plinth, Pedestal & Low-Profile Ancillaries (animGroup) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.032 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('aa_concrete_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.42 * S, 0.025 * S, 2, 2.4));
    const boltGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.038 * S], [0.034 * S, 0.052 * S], [0, 0.052 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const rFoot = L.rPlinth - 0.34 * S;
        const pad = makeMesh(`aa_outrigger_pad_${i + 1}`, outriggerGeo, matTrim);
        pad.position.set(Math.cos(ang) * rFoot, L.plinthH + 0.055 * S, Math.sin(ang) * rFoot);
        pad.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pad);

        const rBolt = L.rPlinth - 0.22 * S;
        const b1 = makeMesh(`aa_plinth_bolt_${i + 1}a`, boltGeo, matSteel);
        b1.position.set(Math.cos(ang - 0.22) * rBolt, L.plinthH - 0.005 * S, Math.sin(ang - 0.22) * rBolt);
        const b2 = makeMesh(`aa_plinth_bolt_${i + 1}b`, boltGeo, matSteel);
        b2.position.set(Math.cos(ang + 0.22) * rBolt, L.plinthH - 0.005 * S, Math.sin(ang + 0.22) * rBolt);
        animGroup.add(b1, b2);
    }
    outriggerGeo.dispose();
    boltGeo.dispose();

    const pedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.08 * S, { segments: 2, smoothness: 2.45, taper: L.pedestalTaper, taperAnchor: 'bottom' }));
    const pedestalMesh = markNamedPart(makeMesh('aa_armored_pedestal', pedestalGeo, matArmor));
    pedestalMesh.position.set(0, L.plinthH - 0.02 * S + L.pedestalH * 0.5, 0);
    animGroup.add(pedestalMesh);
    pedestalGeo.dispose();

    const buttressPts = [
        [0, 0],
        [0.34 * S, 0],
        [0.32 * S, 0.18 * S],
        [0.14 * S, 0.96 * S],
        [0, 1.02 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.18 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const fin = makeMesh(`aa_pedestal_buttress_${i + 1}`, buttressGeo, matTrim);
        fin.position.set(Math.cos(ang) * 0.72 * S, L.plinthH - 0.01 * S, Math.sin(ang) * 0.72 * S);
        fin.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
        animGroup.add(fin);
    }
    buttressGeo.dispose();

    // Front recessed maintenance hatch (strictly proud of tapered wall)
    const hatchGeo = makeRecessedPanel(0.66 * S, 0.60 * S, 0.12 * S, 0.065 * S, 0.042 * S, 0.014 * S, { face: '+z' });
    const hatchMesh = markNamedPart(makeMesh('aa_front_hatch', hatchGeo, matTrim));
    mountOnBounds(hatchMesh, pedestalMesh, '+z', 0.018 * S, [0, -0.08 * S, 0], animGroup);
    hatchGeo.dispose();
    mountSurfaceDecal('aa_hatch_stencil', hatchMesh, matHatchDecal, [0.46 * S, 0.42 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.042 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear cooling louvers for rich back_34 view
    const louverGeo = makeRoundedBox(0.76 * S, 0.055 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`aa_rear_louver_${i + 1}`, louverGeo, matTrim);
        louver.position.set(0, L.plinthH + 0.36 * S + i * 0.16 * S, -L.pedestalD * 0.465);
        louver.rotation.x = 0.24;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Asymmetric low-profile generator box + circular pressure gauge + conduit (strictly below yawPivotY)
    const genBox = markNamedPart(makeMesh('aa_power_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.56 * S, 0.52 * S, 0.03 * S, 2, 2.4)), matTrim));
    genBox.position.set(-0.96 * S, L.plinthH + 0.26 * S, -0.18 * S);
    animGroup.add(genBox);

    const gaugeBezelGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.098 * S, 0.038 * S], [0, 0.038 * S]], 16);
    gaugeBezelGeo.rotateZ(Math.PI * 0.5);
    const gaugeBezel = makeMesh('aa_gen_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(-1.16 * S, L.plinthH + 0.38 * S, -0.18 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();
    mountSurfaceDecal('aa_gen_gauge_face', gaugeBezel, matGaugeDecal, [0.16 * S, 0.16 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const conduitPts = [
        [-0.88 * S, L.plinthH + 0.48 * S, -0.18 * S],
        [-0.86 * S, L.plinthH + 0.68 * S, -0.18 * S],
        [-0.66 * S, L.plinthH + 0.72 * S, -0.14 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.042 * S, 10, 8);
    animGroup.add(makeMesh('aa_power_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    // Slew collar & toothed slew gear ring
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, 0.09 * S],
        [L.rSlew * 0.94, 0.12 * S], [L.rSlew * 0.94, 0.22 * S], [0, 0.22 * S]
    ], 24);
    const slewCollar = markNamedPart(makeMesh('aa_slew_collar', collarGeo, matTrim));
    slewCollar.position.set(0, L.pedestalTopY - 0.02 * S, 0);
    animGroup.add(slewCollar);
    collarGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew * 1.02, L.rSlew * 0.92, 0.46), 0.075 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('aa_slew_gear_ring', slewGearGeo, matGear));
    slewGear.position.set(0, L.yawPivotY - 0.055 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // ---- 2. Rotating Turret Head (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.75],
        [L.rDeck * 0.94, L.deckH], [0, L.deckH]
    ], 24);
    const deckMesh = markNamedPart(makeMesh('aa_turret_deck', deckGeo, matTrim));
    turretYawPivot.add(deckMesh);
    deckGeo.dispose();

    // Twin armored trunnion side cheeks
    const cheekPts = [
        [-0.78 * S, 0.12 * S],
        [0.52 * S, 0.12 * S],
        [0.44 * S, 0.66 * S],
        [0.24 * S, 0.96 * S],
        [-0.46 * S, 0.98 * S],
        [-0.74 * S, 0.68 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.022 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.12 * S, 0.075 * S], [0, 0.075 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`aa_turret_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`aa_trunnion_cap_${tag}`, trunnionCapGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekX + L.cheekThick * 0.5 - 0.01 * S), L.pitchLocalY, L.pitchLocalZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear fire-control bustle counterweight + top hatch stencil + beacons
    const bustleMesh = markNamedPart(makeMesh('aa_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.10 * S, 0.72 * S, 0.62 * S, 0.05 * S, 2, 2.4)), matArmor));
    bustleMesh.position.set(0, 0.52 * S, -0.66 * S);
    turretYawPivot.add(bustleMesh);

    const topHatch = makeMesh('aa_bustle_top_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.06 * S, 0.44 * S, 0.016 * S, 1, 2.5)), matTrim);
    topHatch.position.set(0, 0.90 * S, -0.64 * S);
    turretYawPivot.add(topHatch);
    mountSurfaceDecal('aa_bustle_stencil', topHatch, matTopStencil, [0.54 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const rearBeaconBaseGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.035 * S], [0.048 * S, 0.05 * S], [0, 0.05 * S]], 10);
    const rearBeaconLensGeo = new THREE.SphereGeometry(0.05 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bBase = makeMesh(`aa_beacon_base_${tag}`, rearBeaconBaseGeo, matTrim);
        bBase.position.set(sgn * 0.40 * S, 0.88 * S, -0.86 * S);
        const bLens = makeMesh(`aa_beacon_lens_${tag}`, rearBeaconLensGeo, matGlow, false);
        bLens.position.set(sgn * 0.40 * S, 0.945 * S, -0.86 * S);
        turretYawPivot.add(bBase, bLens);
    }
    rearBeaconBaseGeo.dispose();
    rearBeaconLensGeo.dispose();

    // Hero Asymmetry: Left side armored ammo cassette + chute; Right side electro-optical targeting pod
    const ammoBox = markNamedPart(makeMesh('aa_ammo_cassette_l', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.48 * S, 0.56 * S, 0.035 * S, 2, 2.4)), matArmor));
    ammoBox.position.set(L.cheekX + 0.22 * S, 0.48 * S, -0.06 * S);
    const ammoStrap = makeMesh('aa_ammo_latch_l', makeRoundedBox(0.35 * S, 0.07 * S, 0.14 * S, 0.012 * S, 1, 2.5), matBrass);
    ammoStrap.position.set(L.cheekX + 0.22 * S, 0.54 * S, -0.06 * S);
    const ammoChute = makeMesh('aa_ammo_chute_l', makeRoundedBox(0.18 * S, 0.14 * S, 0.28 * S, 0.016 * S, 1, 2.5), matTrim);
    ammoChute.position.set(L.cheekX + 0.08 * S, 0.64 * S, 0.04 * S);
    turretYawPivot.add(ammoBox, ammoStrap, ammoChute);

    const opticsPod = markNamedPart(makeMesh('aa_optics_pod_r', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.46 * S, 0.035 * S, 2, 2.4)), matTrim));
    opticsPod.position.set(-(L.cheekX + 0.20 * S), 0.56 * S, 0.08 * S);
    const opticsRimGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.05 * S], [0.082 * S, 0.06 * S], [0, 0.06 * S]], 14);
    opticsRimGeo.rotateX(Math.PI * 0.5);
    const opticsRim = makeMesh('aa_optics_bezel_r', opticsRimGeo, matSteel);
    opticsRim.position.set(-(L.cheekX + 0.20 * S), 0.58 * S, 0.30 * S);
    opticsRimGeo.dispose();
    const opticsGlass = makeMesh('aa_optics_glass_r', new THREE.SphereGeometry(0.082 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
    opticsGlass.rotation.x = Math.PI * 0.5;
    opticsGlass.position.set(-(L.cheekX + 0.20 * S), 0.58 * S, 0.31 * S);
    const opticsCore = makeMesh('aa_optics_core_r', new THREE.SphereGeometry(0.038 * S, 8, 6), matGlow, false);
    opticsCore.position.set(-(L.cheekX + 0.20 * S), 0.58 * S, 0.315 * S);
    turretYawPivot.add(opticsPod, opticsRim, opticsGlass, opticsCore);

    // Optional Rotating Tracking Radar Dish (mounted atop rear-left bustle, rotates with turret)
    if (hasRadarDish) {
        const radarMast = makeMesh('aa_radar_mast', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.085 * S, 0.34 * S], [0, 0.34 * S]], 12), matTrim);
        radarMast.position.set(0.32 * S, 0.86 * S, -0.78 * S);
        turretYawPivot.add(radarMast);

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0.32 * S, 1.20 * S, -0.78 * S], {
            role: 'radar_sweep', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const radarHub = makeMesh('aa_radar_hub', makeRoundedBox(0.18 * S, 0.16 * S, 0.20 * S, 0.025 * S, 1, 2.4), matArmor);
        radarHub.position.set(0, 0.06 * S, 0);
        radarPivot.add(radarHub);

        const dishGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.72 * S, 0.42 * S, 0.045 * S, -0.22 * S, -0.14 * S, { segX: 10, segY: 6, oval: 0.35 }));
        const dishMesh = markNamedPart(makeMesh('aa_radar_dish', dishGeo, matSteel));
        dishMesh.position.set(0, 0.22 * S, 0.06 * S);
        dishMesh.rotation.x = -0.18;
        radarPivot.add(dishMesh);
        dishGeo.dispose();

        const feedPos = [0, 0.28 * S, 0.34 * S];
        const feedHead = makeMesh('aa_radar_feed_horn', makeRoundedBox(0.09 * S, 0.08 * S, 0.10 * S, 0.018 * S, 1, 2.4), matBrass);
        feedHead.position.set(feedPos[0], feedPos[1], feedPos[2]);
        const feedGlow = makeMesh('aa_radar_emitter', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        feedGlow.position.set(feedPos[0], feedPos[1], feedPos[2] - 0.045 * S);
        radarPivot.add(feedHead, feedGlow);

        const tripodAnchors = [
            [-0.22 * S, 0.12 * S, 0.08 * S],
            [0.22 * S, 0.12 * S, 0.08 * S],
            [0, 0.36 * S, 0.09 * S]
        ];
        for (let t = 0; t < tripodAnchors.length; t++) {
            makeStrutBetween(`aa_radar_strut_${t + 1}`, tripodAnchors[t], feedPos, 0.014 * S, matTrim, { embed: 0.015 * S, radialSeg: 6, parent: radarPivot });
        }
    }

    // ---- 3. Elevating Mantlet & Recoiling Autocannon Array (barrel_pitch_pivot -> recoil_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, L.pitchLocalZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', [-L.elevRad, 0, 0]);

    const mantletMesh = markNamedPart(makeMesh('aa_gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(L.mantletW, L.mantletH, L.mantletD, 0.055 * S, 2, 2.4)), matArmor));
    mantletMesh.position.set(0, 0, 0.02 * S);
    barrelPitchOffset.add(mantletMesh);

    const breechCap = makeMesh('aa_breech_block', bakeConvexEdgeHighlight(makeRoundedBox(L.mantletW * 0.82, L.mantletH * 0.76, 0.24 * S, 0.03 * S, 1, 2.5)), matTrim);
    breechCap.position.set(0, 0, -0.36 * S);
    barrelPitchOffset.add(breechCap);

    const sightBox = makeMesh('aa_coaxial_sight', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.28 * S, 0.025 * S, 1, 2.4)), matTrim);
    sightBox.position.set(0, L.mantletH * 0.5 + 0.06 * S, 0.08 * S);
    const sightLens = makeMesh('aa_sight_glass', makeRoundedBox(0.16 * S, 0.085 * S, 0.03 * S, 0.01 * S, 1, 2.4), matGlass, false);
    sightLens.position.set(0, L.mantletH * 0.5 + 0.06 * S, 0.22 * S);
    barrelPitchOffset.add(sightBox, sightLens);

    // Coupled hydraulic elevation pistons (look_at_pair, zero detachment through full pitch sweep)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `aa_elev_piston_${tag}`,
            turretYawPivot,
            [sgn * 0.42 * S, 0.22 * S, 0.46 * S],
            barrelPitchOffset,
            [sgn * 0.36 * S, -0.22 * S, 0.26 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matTrim, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 1.55 }
        );
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, -1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = barrelCount === 'quad'
        ? [[-0.22 * S, 0.14 * S], [0.22 * S, 0.14 * S], [-0.22 * S, -0.14 * S], [0.22 * S, -0.14 * S]]
        : [[-0.22 * S, 0], [0.22 * S, 0]];

    const barrelProfile = [
        [0, -0.10 * S],
        [L.rBarrel * 1.48, -0.10 * S],
        [L.rBarrel * 1.48, 0.38 * S],
        [L.rBarrel * 1.26, 0.44 * S],
        [L.rBarrel * 1.26, 0.86 * S],
        [L.rBarrel * 1.02, 0.92 * S],
        [L.rBarrel * 0.90, L.barrelLen - 0.26 * S],
        [L.rBarrel * 1.38, L.barrelLen - 0.20 * S],
        [L.rBarrel * 1.46, L.barrelLen - 0.04 * S],
        [L.rBarrel * 1.18, L.barrelLen],
        [0, L.barrelLen]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const muzzleRingGeo = new THREE.TorusGeometry(L.rBarrel * 1.28, 0.014 * S, 8, 14);

    for (let b = 0; b < barrelOffsets.length; b++) {
        const [bx, by] = barrelOffsets[b];
        const barrel = markNamedPart(makeMesh(`aa_autocannon_barrel_${b + 1}`, barrelGeo, matSteel));
        barrel.position.set(bx, by, 0);
        recoilPivot.add(barrel);

        const mRing = makeMesh(`aa_muzzle_glow_${b + 1}`, muzzleRingGeo, matGlow, false);
        mRing.position.set(bx, by, L.barrelLen - 0.14 * S);
        recoilPivot.add(mRing);
    }
    barrelGeo.dispose();
    muzzleRingGeo.dispose();

    const clampH = barrelCount === 'quad' ? 0.44 * S : 0.24 * S;
    const clampYoke = markNamedPart(makeMesh('aa_barrel_clamp_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, clampH, 0.16 * S, 0.03 * S, 2, 2.4)), matTrim));
    clampYoke.position.set(0, 0, 0.68 * S);
    recoilPivot.add(clampYoke);

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', animGroup, [0, L.plinthH + 0.54 * S, -L.pedestalD * 0.5 - 0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addSocket('roof_mount', turretYawPivot, [0, 0.94 * S, -0.64 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, pedestalMesh, genBox, slewCollar], { name: 'col_aa_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, bustleMesh, ammoBox, opticsPod], { name: 'col_aa_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([mantletMesh, clampYoke], { name: 'col_aa_barrels', type: 'box', parentNode: barrelPitchOffset, layer: 'mechanism' });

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