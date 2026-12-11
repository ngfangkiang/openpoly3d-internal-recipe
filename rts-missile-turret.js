// Asset: rts_missile_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// 360-deg armored slew turret, elevating missile pod, telescoping pistons & spinning radar

export const meta = {
    id: 'rts_missile_turret',
    name: 'RTS Missile Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_turret', 'missile_launcher', 'night_beacons'],
    sceneTags: ['rts', 'turret', 'missile', 'defense', 'base', 'military', 'scifi', 'tower_defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_steel', options: ['vanguard_steel', 'desert_aegis', 'crimson_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        missileTubes: { type: 'select', group: 'structure', default: 'quad', options: ['dual', 'quad', 'hex'] },
        hasRadarArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Quad SAM', values: { colorway: 'vanguard_steel', accentColor: '', missileTubes: 'quad', hasRadarArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dual Pod', values: { colorway: 'desert_aegis', accentColor: '', missileTubes: 'dual', hasRadarArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Bastion Hex Battery', values: { colorway: 'crimson_bastion', accentColor: '', missileTubes: 'hex', hasRadarArray: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Lock-On Active', values: { colorway: 'vanguard_steel', accentColor: '#00E5FF', missileTubes: 'quad', hasRadarArray: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Heavy Hex No-Radar', values: { colorway: 'crimson_bastion', accentColor: '#FF9E2C', missileTubes: 'hex', hasRadarArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_bunker', 'rts_power_reactor', 'rts_radar_uplink', 'rts_laser_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        buildTelescopingPiston, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_steel', 'desert_aegis', 'crimson_bastion'], 'vanguard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const missileTubes = pick(options.missileTubes, ['dual', 'quad', 'hex'], 'quad');
    const hasRadarArray = options.hasRadarArray !== undefined ? Boolean(options.hasRadarArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, missileTubes, hasRadarArray, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_steel: {
            armor: '#526274', trim: '#2E3640', concrete: '#757B84',
            steel: '#B8C4D0', brass: '#D4A24C', warhead: '#C93B4B', glow: '#00E5FF'
        },
        desert_aegis: {
            armor: '#B69A6E', trim: '#4B443A', concrete: '#8B8273',
            steel: '#AEB6BE', brass: '#D9A74A', warhead: '#D86C28', glow: '#FF9E2C'
        },
        crimson_bastion: {
            armor: '#7D353C', trim: '#2A2D34', concrete: '#6A6E78',
            steel: '#BCC5CE', brass: '#D4A24C', warhead: '#F2C14E', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tubeCols = missileTubes === 'hex' ? 3 : 2;
    const tubeRows = missileTubes === 'dual' ? 1 : 2;
    const podWVal = (missileTubes === 'hex' ? 1.56 : 1.16) * S;
    const podHVal = (missileTubes === 'dual' ? 0.64 : 1.04) * S;

    const L = strictLayout({
        S,
        rPlinth: 1.92 * S, plinthH: 0.28 * S,
        bunkerW: 2.08 * S, bunkerH: 1.24 * S, bunkerD: 2.08 * S, bunkerTaper: 0.86,
        rSlew: 0.88 * S, slewH: 0.22 * S,
        yawPivotY: 1.72 * S,
        turretW: (missileTubes === 'hex' ? 2.18 : 1.82) * S,
        turretH: 0.56 * S, turretD: 1.62 * S,
        cradleHalfW: (podWVal * 0.5) + 0.14 * S,
        cheekThick: 0.18 * S, cheekH: 0.86 * S,
        trunnionLocalY: 0.84 * S, trunnionLocalZ: 0.08 * S,
        podW: podWVal, podH: podHVal, podD: 1.54 * S,
        rTube: (missileTubes === 'hex' ? 0.175 : 0.195) * S,
        tubeCols, tubeRows,
        recoilStroke: 0.20 * S,
        pitchRestRad: -0.26,
        rMast: 0.065 * S, rBeacon: 0.095 * S, rCable: 0.048 * S
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.46,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.20, hdrMetalness: 0.42
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGear = makeMat('mat_turret_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matWarhead = makeMat('mat_turret_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.34, metalness: 0.16
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#1A2D3D', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_gear) matByName.mat_turret_gear.color.set(p.brass);
        if (matByName.mat_turret_warhead) matByName.mat_turret_warhead.color.set(p.warhead);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.35);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    // ---- 1. Static Armored Base & Plinth (strictly below yawPivotY - 0.05*S) ----
    const baseGroup = makeGroup('turret_base_group');
    animGroup.add(baseGroup);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthGeo = makeBeveledExtrude(octPts, L.plinthH, 0.045 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 });
    const plinthMesh = markNamedPart(makeMesh('turret_concrete_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRingGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.78, 0], [L.rPlinth * 0.78, 0.06 * S],
        [L.rPlinth * 0.73, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(16, 12));
    const plinthRing = makeMesh('turret_plinth_collar', plinthRingGeo, matTrim);
    plinthRing.position.set(0, L.plinthH - 0.01 * S, 0);
    baseGroup.add(plinthRing);
    plinthRingGeo.dispose();

    const bunkerBaseY = L.plinthH + 0.06 * S;
    const bunkerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.12 * S, 2, 2.45, L.bunkerTaper));
    const bunkerMesh = markNamedPart(makeMesh('turret_bunker_pedestal', bunkerGeo, matArmor));
    bunkerMesh.position.set(0, bunkerBaseY + L.bunkerH * 0.5, 0);
    baseGroup.add(bunkerMesh);
    bunkerGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.86 * S, 0.68 * S, 0.05 * S, 2, 2.4, 0.72));
    const footPadGeo = makeRoundedBox(0.44 * S, 0.14 * S, 0.48 * S, 0.03 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.015 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        const leg = makeMesh(`base_buttress_${i + 1}`, buttressGeo, matTrim);
        leg.position.set(dx * 1.16 * S, L.plinthH + 0.42 * S, dz * 1.16 * S);
        leg.rotation.y = ang;
        leg.rotateX(-0.24);
        const pad = makeMesh(`base_footpad_${i + 1}`, footPadGeo, matSteel);
        pad.position.set(dx * 1.40 * S, L.plinthH + 0.06 * S, dz * 1.40 * S);
        pad.rotation.y = ang;
        const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matGear);
        bolt.position.set(dx * 1.54 * S, L.plinthH + 0.13 * S, dz * 1.54 * S);
        bolt.rotation.y = ang;
        baseGroup.add(leg, pad, bolt);
    }
    buttressGeo.dispose();
    footPadGeo.dispose();
    boltGeo.dispose();

    // Front recessed maintenance hatch (mounted proud of tapered bunker face)
    const hatchGeo = makeRecessedPanel(0.76 * S, 0.68 * S, 0.16 * S, 0.08 * S, 0.08 * S, 0.018 * S);
    const frontHatch = markNamedPart(makeMesh('bunker_front_hatch', hatchGeo, matTrim));
    mountOnBounds(frontHatch, bunkerMesh, '+z', 0.016 * S, [0, -0.06 * S, 0], baseGroup);
    hatchGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_turret_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8B339';
        for (let i = -h; i < w + h; i += 52) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h * 0.76);
            ctx2d.lineTo(i + 26, h * 0.76);
            ctx2d.lineTo(i + 6, h);
            ctx2d.lineTo(i - 20, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h * 0.64);
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SAM-04', w * 0.5, h * 0.34, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('DEFENSE GRID', w * 0.5, h * 0.56, w - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('bunker_hatch_plate', frontHatch, matHazardDecal, [0.54 * S, 0.48 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: baseGroup
    });

    // Rear power junction box & twin conduits (back_34 detail, below yawPivotY)
    const rearBoxGeo = makeRecessedPanel(0.84 * S, 0.62 * S, 0.22 * S, 0.07 * S, 0.08 * S, 0.02 * S, { face: '-z' });
    const rearBox = makeMesh('bunker_rear_junction', rearBoxGeo, matTrim);
    mountOnBounds(rearBox, bunkerMesh, '-z', 0.018 * S, [0, -0.06 * S, 0], baseGroup);
    rearBoxGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cableGeo = makeTaperedTube([
            [sgn * 0.22 * S, bunkerBaseY + 0.42 * S, -L.bunkerD * 0.52],
            [sgn * 0.28 * S, bunkerBaseY + 0.34 * S, -L.bunkerD * 0.64],
            [sgn * 0.30 * S, L.plinthH + 0.14 * S, -L.bunkerD * 0.66],
            [sgn * 0.28 * S, L.plinthH - 0.02 * S, -L.bunkerD * 0.58]
        ], L.rCable, lodSeg(12, 8), lodSeg(8, 6));
        baseGroup.add(makeMesh(`bunker_power_cable_${sgn > 0 ? 'l' : 'r'}`, cableGeo, matRubber));
        cableGeo.dispose();
    }

    // Side armored cooling louvers on bunker (+/-X)
    const louverGeo = makeRoundedBox(0.10 * S, 0.08 * S, 0.72 * S, 0.018 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        for (let lv = 0; lv < 3; lv++) {
            const louver = makeMesh(`bunker_louver_${sgn > 0 ? 'l' : 'r'}_${lv + 1}`, louverGeo, matTrim);
            const ly = bunkerBaseY + 0.40 * S + lv * 0.20 * S;
            const frac = (ly - bunkerBaseY) / L.bunkerH;
            const xSurface = (L.bunkerW * 0.5) * (1 - (1 - L.bunkerTaper) * frac);
            louver.position.set(sgn * (xSurface + 0.015 * S), ly, 0);
            baseGroup.add(louver);
        }
    }
    louverGeo.dispose();

    // Slew ring pedestal & brass rotary gear teeth collar
    const slewBaseY = bunkerBaseY + L.bunkerH - 0.04 * S;
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.08, 0], [L.rSlew * 1.08, 0.08 * S],
        [L.rSlew * 0.96, 0.12 * S], [L.rSlew * 0.96, L.slewH], [0, L.slewH]
    ], lodSeg(20, 14));
    const slewMesh = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matSteel));
    slewMesh.position.set(0, slewBaseY, 0);
    baseGroup.add(slewMesh);
    slewGeo.dispose();

    const gearRingGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.03, 0], [L.rSlew * 1.03, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(20, 14));
    const gearRing = makeMesh('turret_slew_gear', gearRingGeo, matGear);
    gearRing.position.set(0, slewBaseY + 0.095 * S, 0);
    baseGroup.add(gearRing);
    gearRingGeo.dispose();

    // ---- 2. 360-deg Rotating Turret Yaw Assembly ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.08 * S, 2, 2.4, 0.94));
    const deckMesh = markNamedPart(makeMesh('turret_armored_deck', deckGeo, matArmor));
    deckMesh.position.set(0, L.turretH * 0.5, -0.06 * S);
    turretYaw.add(deckMesh);
    deckGeo.dispose();

    // Rear counterweight bustle + ammo rack + exhaust grille (back_34 detail)
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.84, 0.62 * S, 0.66 * S, 0.07 * S, 2, 2.4, 0.92));
    const bustleMesh = markNamedPart(makeMesh('turret_rear_bustle', bustleGeo, matTrim));
    bustleMesh.position.set(0, L.turretH + 0.24 * S, -0.58 * S);
    turretYaw.add(bustleMesh);
    bustleGeo.dispose();

    const rearGrateGeo = makeRecessedPanel(L.turretW * 0.54, 0.36 * S, 0.10 * S, 0.05 * S, 0.05 * S, 0.015 * S, { face: '-z' });
    const rearGrate = makeMesh('turret_bustle_grate', rearGrateGeo, matSteel);
    mountOnBounds(rearGrate, bustleMesh, '-z', 0.014 * S, [0, 0, 0], turretYaw);
    rearGrateGeo.dispose();

    // Twin U-shaped armored trunnion cheeks
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick, L.cheekH, 0.92 * S, 0.045 * S, 2, 2.45, 0.86));
    const capGeo = makeLatheProfile([
        [0, -0.04 * S], [0.16 * S, -0.04 * S], [0.16 * S, 0.05 * S], [0.12 * S, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const cheekX = sgn * (L.cradleHalfW + L.cheekThick * 0.5);
        const cheek = markNamedPart(makeMesh(`turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(cheekX, L.turretH + L.cheekH * 0.44, L.trunnionLocalZ);
        turretYaw.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matGear);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + L.cheekThick), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Side faction emblem decals on turret cheeks
    const matFactionDecal = makeCanvasDecal('mat_turret_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.08);
        ctx2d.lineTo(w * 0.88, h * 0.30);
        ctx2d.lineTo(w * 0.80, h * 0.80);
        ctx2d.lineTo(w * 0.5, h * 0.94);
        ctx2d.lineTo(w * 0.20, h * 0.80);
        ctx2d.lineTo(w * 0.12, h * 0.30);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#E8B339';
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.66, h * 0.64);
        ctx2d.lineTo(w * 0.5, h * 0.54);
        ctx2d.lineTo(w * 0.34, h * 0.64);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('turret_emblem_l', deckMesh, matFactionDecal, [0.36 * S, 0.36 * S], {
        face: '+x', offsetUV: [0.22 * S, 0], surfaceOffset: 0.006 * S, parent: turretYaw
    });
    mountSurfaceDecal('turret_emblem_r', deckMesh, matFactionDecal, [0.36 * S, 0.36 * S], {
        face: '-x', offsetUV: [-0.22 * S, 0], surfaceOffset: 0.006 * S, parent: turretYaw
    });

    // Asymmetric Right (-X) Optical Targeting & Laser Designator Pod (rotates with turret)
    const sensorX = -(L.turretW * 0.5 + 0.16 * S);
    const sensorHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.38 * S, 0.56 * S, 0.05 * S, 2, 2.4));
    const sensorPod = markNamedPart(makeMesh('turret_targeting_pod', sensorHousingGeo, matTrim));
    sensorPod.position.set(sensorX, L.turretH + 0.28 * S, 0.16 * S);
    turretYaw.add(sensorPod);
    sensorHousingGeo.dispose();

    makeStrutBetween('sensor_pod_arm', [-(L.cradleHalfW + L.cheekThick * 0.5), L.turretH + 0.24 * S, 0.14 * S], [sensorX + 0.10 * S, L.turretH + 0.28 * S, 0.16 * S], 0.06 * S, matSteel, { parent: turretYaw, embed: 0.04 * S });

    const lensBezelGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.125 * S, 0.08 * S], [0.095 * S, 0.10 * S], [0, 0.10 * S]
    ], lodSeg(14, 10));
    lensBezelGeo.rotateX(Math.PI * 0.5);
    const lensBezel = makeMesh('sensor_optic_bezel', lensBezelGeo, matSteel);
    lensBezel.position.set(sensorX, L.turretH + 0.30 * S, 0.42 * S);
    turretYaw.add(lensBezel);
    lensBezelGeo.dispose();

    const opticCore = makeMesh('sensor_optic_core', new THREE.SphereGeometry(0.072 * S, 10, 8), matGlow, false);
    opticCore.scale.set(1, 1, 0.55);
    opticCore.position.set(sensorX, L.turretH + 0.30 * S, 0.495 * S);
    turretYaw.add(opticCore);

    const opticGlass = makeMesh('sensor_optic_glass', new THREE.SphereGeometry(0.092 * S, 10, 8), matGlass, false);
    opticGlass.scale.set(1, 1, 0.52);
    opticGlass.position.set(sensorX, L.turretH + 0.30 * S, 0.505 * S);
    turretYaw.add(opticGlass);

    // Rear top status beacon dome (localized <= 10% emissive accent)
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.05 * S], [0.10 * S, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(12, 8));
    const beaconBase = makeMesh('turret_beacon_base', beaconBaseGeo, matSteel);
    beaconBase.position.set(-0.34 * S, L.turretH + 0.54 * S, -0.68 * S);
    turretYaw.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = makeMesh('turret_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlow, false);
    beaconDome.position.set(-0.34 * S, L.turretH + 0.65 * S, -0.68 * S);
    turretYaw.add(beaconDome);

    // Optional Asymmetric Left (+X) Spinning Radar Array (parented to turretYaw so zero sweep clip)
    if (hasRadarArray) {
        const radarX = L.turretW * 0.34;
        const radarZ = -0.62 * S;
        const mastBaseY = L.turretH + 0.52 * S;
        const mastH = 0.58 * S;
        const mastGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.12 * S, 0.14 * S], [L.rMast, 0.20 * S],
            [L.rMast, mastH], [0.10 * S, mastH + 0.04 * S], [0, mastH + 0.04 * S]
        ], lodSeg(12, 8));
        const mastMesh = markNamedPart(makeMesh('turret_radar_mast', mastGeo, matSteel));
        mastMesh.position.set(radarX, mastBaseY, radarZ);
        turretYaw.add(mastMesh);
        mastGeo.dispose();

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [radarX, mastBaseY + mastH + 0.04 * S, radarZ], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const dishHub = makeMesh('radar_hub', makeRoundedBox(0.20 * S, 0.18 * S, 0.18 * S, 0.03 * S, 2, 2.4), matTrim);
        dishHub.position.set(0, 0.08 * S, 0);
        radarPivot.add(dishHub);

        const dishGeo = makeCurvedPatch(0.78 * S, 0.42 * S, 0.055 * S, 0.32, 0.22, { segX: 8, segY: 5, oval: 0.4 });
        const dishMesh = markNamedPart(makeMesh('radar_dish', dishGeo, matSteel));
        dishMesh.position.set(0, 0.24 * S, 0.08 * S);
        dishMesh.rotation.x = -0.22;
        radarPivot.add(dishMesh);
        dishGeo.dispose();

        makeStrutBetween('radar_feed_arm', [0, 0.22 * S, 0.08 * S], [0, 0.28 * S, 0.34 * S], 0.024 * S, matGear, { parent: radarPivot, embed: 0.02 * S });
        const feedTip = makeMesh('radar_feed_tip', new THREE.SphereGeometry(0.045 * S, 8, 6), matGlow, false);
        feedTip.position.set(0, 0.28 * S, 0.35 * S);
        radarPivot.add(feedTip);
    }

    // ---- 3. Elevating Missile Launcher Pod & Recoil Slide ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 8] }
    }));
    const pitchOffset = makeOffsetGroup(barrelPitch, 'launcher_pitch_offset', [L.pitchRestRad, 0, 0]);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', pitchOffset, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const podBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.08 * S, 2, 2.4));
    const podBox = markNamedPart(makeMesh('missile_pod_housing', podBoxGeo, matArmor));
    recoilPivot.add(podBox);
    podBoxGeo.dispose();

    // Heavy armored reinforcing collars around the pod
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.09 * S, L.podH + 0.09 * S, 0.16 * S, 0.03 * S, 2, 2.45));
    for (const [si, sz] of [[-0.44 * S], [0.46 * S]].map((v, idx) => [idx + 1, v[0]])) {
        const strap = makeMesh(`missile_pod_strap_${si}`, strapGeo, matTrim);
        strap.position.set(0, 0, sz);
        recoilPivot.add(strap);
    }
    strapGeo.dispose();

    // Armored top blast hood & rear exhaust blast grille
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.06 * S, 0.10 * S, L.podD * 0.78, 0.03 * S, 2, 2.4));
    const topHood = makeMesh('missile_pod_top_shield', hoodGeo, matTrim);
    topHood.position.set(0, L.podH * 0.5 + 0.06 * S, 0.08 * S);
    recoilPivot.add(topHood);
    hoodGeo.dispose();

    const exhaustGeo = makeRecessedPanel(L.podW * 0.80, L.podH * 0.72, 0.12 * S, 0.06 * S, 0.06 * S, 0.015 * S, { face: '-z' });
    const exhaustGrille = markNamedPart(makeMesh('missile_pod_exhaust', exhaustGeo, matTrim));
    exhaustGrille.position.set(0, 0, -L.podD * 0.5 - 0.02 * S);
    recoilPivot.add(exhaustGrille);
    exhaustGeo.dispose();

    // Tube array & loaded missile warheads (dynamic by missileTubes knob)
    const tubeGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.82, 0], [L.rTube * 0.82, 0.12 * S],
        [L.rTube, 0.12 * S], [L.rTube, 0.24 * S], [L.rTube * 0.84, 0.24 * S],
        [L.rTube * 0.84, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(14, 10));
    tubeGeo.rotateX(Math.PI * 0.5);

    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.68, 0], [L.rTube * 0.70, 0.14 * S],
        [L.rTube * 0.52, 0.28 * S], [L.rTube * 0.22, 0.38 * S], [0, 0.42 * S]
    ], lodSeg(14, 10));
    warheadGeo.rotateX(Math.PI * 0.5);

    const seekerGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.24, 0], [L.rTube * 0.14, 0.05 * S], [0, 0.07 * S]
    ], lodSeg(10, 8));
    seekerGeo.rotateX(Math.PI * 0.5);

    const colSpan = L.podW * 0.62;
    const rowSpan = L.podH * 0.46;
    const frontFaceZ = L.podD * 0.5 - 0.02 * S;
    let tubeIdx = 0;
    for (let r = 0; r < L.tubeRows; r++) {
        const ty = L.tubeRows === 1 ? 0 : (r === 0 ? rowSpan * 0.5 : -rowSpan * 0.5);
        for (let c = 0; c < L.tubeCols; c++) {
            tubeIdx++;
            const tx = L.tubeCols === 1 ? 0 : -colSpan * 0.5 + (c / (L.tubeCols - 1)) * colSpan;
            const sleeve = makeMesh(`missile_tube_${tubeIdx}`, tubeGeo, matSteel);
            sleeve.position.set(tx, ty, frontFaceZ - 0.06 * S);
            const warhead = makeMesh(`missile_warhead_${tubeIdx}`, warheadGeo, matWarhead);
            warhead.position.set(tx, ty, frontFaceZ - 0.04 * S);
            const seeker = makeMesh(`missile_seeker_${tubeIdx}`, seekerGeo, matGear);
            seeker.position.set(tx, ty, frontFaceZ + 0.34 * S);
            recoilPivot.add(sleeve, warhead, seeker);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();
    seekerGeo.dispose();

    // Telescoping elevation hydraulic pistons (coupled look_at_pair across barrel_pitch_pivot)
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.podW * 0.34);
        buildTelescopingPiston(
            `elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [px, L.turretH - 0.04 * S, 0.54 * S],
            pitchOffset, [px, -L.podH * 0.44, 0.36 * S],
            [0.058 * S, 0.036 * S],
            { cylinder: matTrim, rod: matSteel },
            { embed: 0.03 * S, maxStrokeRatio: 1.45 }
        );
    }

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.podD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', recoilPivot, [0, 0, -L.podD * 0.5 - 0.08 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('roof_mount', turretYaw, [0, L.turretH + 0.58 * S, -0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYaw, { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}