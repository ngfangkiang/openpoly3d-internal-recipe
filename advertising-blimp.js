// Asset: advertising_blimp | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft (Airship) | Rig: wheeled_vehicle | Single-Root fuselage_pivot
// Features: Sculpted teardrop envelope, 3-sided glazed gondola, vectored twin rotors, 512px LED billboards, asymmetric broadcast gimbal.

export const meta = {
    id: 'advertising_blimp',
    name: 'Advertising Blimp',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'aerial_vehicle', 'billboard_display'],
    sceneTags: ['airship', 'blimp', 'advertising', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sky_metro', options: ['sky_metro', 'crimson_expo', 'cyber_night'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        envelopeLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        finStyle: { type: 'select', group: 'structure', default: 'cruciform', options: ['cruciform', 'x_tail', 'box_shroud'] },
        hasLedBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sky Metro Hero', values: { colorway: 'sky_metro', accentColor: '', envelopeLength: 6.4, finStyle: 'cruciform', hasLedBoard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sport Blimp', values: { colorway: 'crimson_expo', accentColor: '', envelopeLength: 5.4, finStyle: 'x_tail', hasLedBoard: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Shroud Airship', values: { colorway: 'sky_metro', accentColor: '', envelopeLength: 7.4, finStyle: 'box_shroud', hasLedBoard: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Cyber Night Broadcast', values: { colorway: 'cyber_night', accentColor: '#00E5FF', envelopeLength: 6.4, finStyle: 'box_shroud', hasLedBoard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Expo X-Tail', values: { colorway: 'crimson_expo', accentColor: '#FF9E2C', envelopeLength: 6.9, finStyle: 'x_tail', hasLedBoard: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_control_tower', 'sky_mooring_mast', 'city_rooftop_billboard', 'stadium_floodlight_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeRoundedBox, makeLoftSurface, makeStrutBetween,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sky_metro', 'crimson_expo', 'cyber_night'], 'sky_metro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const envelopeLength = clamp(options.envelopeLength, 5.4, 7.4, 6.4);
    const finStyle = pick(options.finStyle, ['cruciform', 'x_tail', 'box_shroud'], 'cruciform');
    const hasLedBoard = options.hasLedBoard !== undefined ? Boolean(options.hasLedBoard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, envelopeLength, finStyle, hasLedBoard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sky_metro: { hull: '#F2F6FA', stripe: '#2563C8', gondola: '#E6EDF5', trim: '#252C38', metal: '#B8C4D0', glow: '#FF9E2C', boardBg: '#0E2448', boardTitle: 'SKYLINE AIR' },
        crimson_expo: { hull: '#FAF2E6', stripe: '#C93B4B', gondola: '#F2E5D5', trim: '#2C2629', metal: '#D4A24C', glow: '#FFB830', boardBg: '#3D101B', boardTitle: 'EXPO LIVE' },
        cyber_night: { hull: '#2E3646', stripe: '#1C222E', gondola: '#262D3B', trim: '#161A22', metal: '#8895A6', glow: '#00E5FF', boardBg: '#0B1626', boardTitle: 'NEON METRO' }
    };
    const pal = PALETTES[colorway] || PALETTES.sky_metro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const envL = envelopeLength * S;
    const halfL = envL * 0.5;
    const rEnv = envL * 0.212;
    const gondolaBotY = 0.34 * S;
    const gondolaH = 0.92 * S;
    const gondolaW = 0.94 * S;
    const gondolaL = 2.18 * S;
    const gondolaZ = 0.16 * S;
    const envY = gondolaBotY + gondolaH + rEnv + 0.12 * S;

    const L = strictLayout({
        S, envL, halfL, rEnv, envY,
        gondolaBotY, gondolaH, gondolaW, gondolaL, gondolaZ,
        gondolaFloorY: gondolaBotY + 0.12 * S,
        gondolaRoofY: gondolaBotY + gondolaH,
        rWheel: 0.17 * S,
        wheelW: 0.12 * S,
        nacelleX: gondolaW * 0.5 + 0.44 * S,
        nacelleY: gondolaBotY + 0.42 * S,
        nacelleZ: gondolaZ - 0.42 * S,
        rProp: 0.28 * S,
        finZ: -halfL + envL * 0.16,
        finSpan: rEnv * 0.78,
        finRootChord: envL * 0.20,
        finTipChord: envL * 0.10,
        finSweep: envL * 0.08,
        boardL: envL * 0.42,
        boardH: rEnv * 0.76,
        boardZ: envL * 0.04
    });

    const evalEnvRadius = (z) => {
        const u = Math.max(0, Math.min(1, (z + L.halfL) / L.envL));
        if (u <= 0.0001 || u >= 0.9999) return 0;
        return L.rEnv * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.85);
    };

    const matHull = makeMat('mat_blimp_hull', 'primary_surface', { color: pal.hull, roughness: 0.46, metalness: 0.05, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset });
    const matStripe = makeMat('mat_blimp_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.36, metalness: 0.10, hdrClearcoat: 0.55 });
    const matGondola = makeMat('mat_blimp_gondola', 'primary_surface', { color: pal.gondola, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.72 });
    const matTrim = makeMat('mat_blimp_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_blimp_rubber', 'secondary_trim', { color: '#1F232B', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matMetal = makeMat('mat_blimp_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matWheelRim = makeMat('mat_blimp_wheel_rim', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_blimp_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matSeat = makeMat('mat_blimp_seat', 'cloth_accent', { color: '#3E4756', roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matSearchlight = makeMat('mat_blimp_searchlight', 'emissive_core', {
        color: '#FFF6E0', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF0C2', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF0C2', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF0C2', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_blimp_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.35, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_blimp_nav_green', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.35, nightEmissive: '#22E568', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matBeaconAccent = makeMat('mat_blimp_beacon_accent', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matLedDecal = makeCanvasDecal('mat_blimp_led_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.boardBg;
        ctx.fillRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, pal.stripe);
        grad.addColorStop(0.55, pal.boardBg);
        grad.addColorStop(1, '#09111E');
        ctx.fillStyle = grad;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(82, h * 0.5, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(64, h * 0.5 + 10);
        ctx.lineTo(106, h * 0.5 - 12);
        ctx.lineTo(94, h * 0.5 + 16);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.boardTitle, 146, h * 0.40, w - 172);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('AERIAL BROADCAST · LIVE 24/7', 148, h * 0.68, w - 176);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_blimp_console_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121A24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#1C364D';
        ctx.fillRect(28, 30, 190, h - 60);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(123, h * 0.5, 58, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('ALT 420M', 242, 74, 230);
        ctx.fillStyle = '#7AF5A3';
        ctx.fillText('HELIUM 98%', 242, 128, 230);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('HDG 042°', 242, 182, 230);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sky_metro;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blimp_hull) matByName.mat_blimp_hull.color.set(p.hull);
        if (matByName.mat_blimp_stripe) matByName.mat_blimp_stripe.color.set(p.stripe);
        if (matByName.mat_blimp_gondola) matByName.mat_blimp_gondola.color.set(p.gondola);
        if (matByName.mat_blimp_trim) matByName.mat_blimp_trim.color.set(p.trim);
        if (matByName.mat_blimp_metal) matByName.mat_blimp_metal.color.set(p.metal);
        if (matByName.mat_blimp_wheel_rim) matByName.mat_blimp_wheel_rim.color.set(p.metal);
        if (matByName.mat_blimp_beacon_accent) {
            matByName.mat_blimp_beacon_accent.color.set(gx);
            setDayEmissive(matByName.mat_blimp_beacon_accent, gx, 0.32);
            setNightEmissive(matByName.mat_blimp_beacon_accent, gx, 1.5);
        }
        if (matByName.mat_blimp_led_decal) {
            setDayEmissive(matByName.mat_blimp_led_decal, gx, 0.22);
            setNightEmissive(matByName.mat_blimp_led_decal, gx, 1.35);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-10, 10] }
    }));

    // 1. Primary Teardrop Gas Envelope + Nose/Tail Caps + Girth Bands
    const envPairs = [[0, -L.halfL]];
    const envSteps = 26;
    for (let i = 1; i < envSteps; i++) {
        const z = -L.halfL + (L.envL * i) / envSteps;
        envPairs.push([evalEnvRadius(z), z]);
    }
    envPairs.push([0, L.halfL]);
    const envGeo = makeLatheProfile(envPairs, 28);
    envGeo.rotateX(Math.PI * 0.5);
    const envelopeMesh = markNamedPart(makeMesh('envelope_hull', envGeo, matHull));
    envelopeMesh.position.set(0, L.envY, 0);
    fuselagePivot.add(envelopeMesh);
    envGeo.dispose();

    const noseStartZ = L.halfL - L.envL * 0.14;
    const nosePairs = [[0, noseStartZ]];
    for (let i = 0; i <= 7; i++) {
        const z = noseStartZ + (L.halfL - noseStartZ) * (i / 7);
        const r = evalEnvRadius(z);
        nosePairs.push([r > 0.001 ? r + 0.014 * S : 0, z + 0.012 * S]);
    }
    const noseGeo = makeLatheProfile(nosePairs, 24);
    noseGeo.rotateX(Math.PI * 0.5);
    const noseCap = markNamedPart(makeMesh('nose_mooring_cone', noseGeo, matStripe));
    noseCap.position.set(0, L.envY, 0);
    fuselagePivot.add(noseCap);
    noseGeo.dispose();

    const probeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.10 * S], [0.020 * S, 0.34 * S], [0, 0.38 * S]], 10);
    probeGeo.rotateX(Math.PI * 0.5);
    const noseProbe = makeMesh('nose_mooring_probe', probeGeo, matMetal);
    noseProbe.position.set(0, L.envY, L.halfL - 0.04 * S);
    fuselagePivot.add(noseProbe);
    probeGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const zA = L.halfL - L.envL * 0.04;
        const zB = L.halfL - L.envL * 0.22;
        const rA = evalEnvRadius(zA) + 0.012 * S;
        const rB = evalEnvRadius(zB) + 0.010 * S;
        makeStrutBetween(
            `nose_batten_${i + 1}`,
            [Math.cos(ang) * rA, L.envY + Math.sin(ang) * rA, zA],
            [Math.cos(ang) * rB, L.envY + Math.sin(ang) * rB, zB],
            0.022 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot }
        );
    }

    const tailCapEndZ = -L.halfL + L.envL * 0.13;
    const tailPairs = [[0, -L.halfL - 0.012 * S]];
    for (let i = 1; i <= 6; i++) {
        const z = -L.halfL + (tailCapEndZ + L.halfL) * (i / 6);
        tailPairs.push([evalEnvRadius(z) + 0.014 * S, z]);
    }
    tailPairs.push([0, tailCapEndZ]);
    const tailGeo = makeLatheProfile(tailPairs, 22);
    tailGeo.rotateX(Math.PI * 0.5);
    const tailCap = makeMesh('tail_cone_cap', tailGeo, matStripe);
    tailCap.position.set(0, L.envY, 0);
    fuselagePivot.add(tailCap);
    tailGeo.dispose();

    const tailBeacon = makeMesh('tail_strobe_beacon', makeRoundedBox(0.11 * S, 0.11 * S, 0.16 * S, 0.03 * S, 2, 2.5), matBeaconAccent, false);
    tailBeacon.position.set(0, L.envY, -L.halfL - 0.04 * S);
    fuselagePivot.add(tailBeacon);

    for (const [bTag, bz] of [['fwd', L.envL * 0.24], ['aft', -L.envL * 0.22]]) {
        const rBand = evalEnvRadius(bz) + 0.012 * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.032 * S, 8, 28);
        const band = makeMesh(`hull_girth_band_${bTag}`, bandGeo, matStripe);
        band.position.set(0, L.envY, bz);
        fuselagePivot.add(band);
        bandGeo.dispose();
    }

    const dorsalSpine = makeMesh('dorsal_catwalk_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, L.envL * 0.42, 0.03 * S, 2, 2.4)), matTrim);
    dorsalSpine.position.set(0, L.envY + L.rEnv - 0.04 * S, L.envL * 0.06);
    const dorsalPod = makeMesh('dorsal_strobe_pod', makeRoundedBox(0.16 * S, 0.12 * S, 0.28 * S, 0.03 * S, 2, 2.5), matMetal);
    dorsalPod.position.set(0, L.envY + L.rEnv + 0.06 * S, L.envL * 0.06);
    const dorsalBeacon = makeMesh('dorsal_strobe_lens', makeRoundedBox(0.10 * S, 0.07 * S, 0.10 * S, 0.025 * S, 2, 2.6), matBeaconAccent, false);
    dorsalBeacon.position.set(0, L.envY + L.rEnv + 0.14 * S, L.envL * 0.06);
    const ventralKeel = makeMesh('ventral_keel_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, L.gondolaL * 1.18, 0.03 * S, 2, 2.4)), matTrim);
    ventralKeel.position.set(0, L.envY - L.rEnv + 0.04 * S, L.gondolaZ);
    fuselagePivot.add(dorsalSpine, dorsalPod, dorsalBeacon, ventralKeel);

    // 2. Open-Pillar 3-Sided Glazed Gondola Cabin + Interior + Landing Skids & Nose Wheel
    const gondolaTubH = 0.44 * S;
    const gondolaTub = markNamedPart(makeMesh('gondola_lower_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW, gondolaTubH, L.gondolaL, 0.08 * S, 3, 2.4, 1.06)), matGondola));
    gondolaTub.position.set(0, L.gondolaBotY + gondolaTubH * 0.5, L.gondolaZ);
    const gondolaBumper = makeMesh('gondola_chin_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 0.86, 0.14 * S, 0.24 * S, 0.035 * S, 2, 2.4)), matTrim);
    gondolaBumper.position.set(0, L.gondolaBotY + 0.14 * S, L.gondolaZ + L.gondolaL * 0.5 - 0.02 * S);
    const gondolaRearBulkhead = makeMesh('gondola_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 0.94, L.gondolaH - gondolaTubH + 0.06 * S, 0.46 * S, 0.05 * S, 2, 2.4)), matGondola);
    gondolaRearBulkhead.position.set(0, L.gondolaBotY + gondolaTubH + (L.gondolaH - gondolaTubH) * 0.5 - 0.02 * S, L.gondolaZ - L.gondolaL * 0.5 + 0.25 * S);
    const gondolaRoof = markNamedPart(makeMesh('gondola_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 0.98, 0.13 * S, L.gondolaL * 0.96, 0.04 * S, 2, 2.4)), matStripe));
    gondolaRoof.position.set(0, L.gondolaRoofY - 0.04 * S, L.gondolaZ - 0.02 * S);
    fuselagePivot.add(gondolaTub, gondolaBumper, gondolaRearBulkhead, gondolaRoof);

    const winBotY = L.gondolaBotY + gondolaTubH - 0.02 * S;
    const winTopY = L.gondolaRoofY - 0.08 * S;
    const winH = winTopY - winBotY;
    const winMidY = (winBotY + winTopY) * 0.5;
    const frontWinZ = L.gondolaZ + L.gondolaL * 0.5 - 0.12 * S;
    const midPillarZ = L.gondolaZ + 0.24 * S;
    const rearWinZ = L.gondolaZ - L.gondolaL * 0.5 + 0.48 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.gondolaW * 0.46);
        makeStrutBetween(`gondola_pillar_a_${tag}`, [px, winBotY, frontWinZ], [px * 0.92, winTopY, frontWinZ - 0.16 * S], 0.028 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`gondola_pillar_b_${tag}`, [px, winBotY, midPillarZ], [px * 0.94, winTopY, midPillarZ - 0.02 * S], 0.026 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`gondola_pillar_c_${tag}`, [px, winBotY, rearWinZ], [px * 0.94, winTopY, rearWinZ], 0.028 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });

        const sideGlass = makeMesh(`gondola_side_glass_${tag}`, makeRoundedBox(0.024 * S, winH * 0.94, (frontWinZ - rearWinZ) * 0.92, 0.008 * S, 1, 2.8), matGlass, false);
        sideGlass.position.set(px * 0.96, winMidY, (frontWinZ + rearWinZ) * 0.5 - 0.04 * S);
        sideGlass.userData.aoOccluder = false;
        fuselagePivot.add(sideGlass);
    }

    const frontGlass = makeMesh('gondola_front_windshield', makeRoundedBox(L.gondolaW * 0.86, winH * 1.02, 0.026 * S, 0.008 * S, 1, 2.8), matGlass, false);
    frontGlass.position.set(0, winMidY, frontWinZ - 0.08 * S);
    frontGlass.rotation.x = -0.30;
    frontGlass.userData.aoOccluder = false;
    fuselagePivot.add(frontGlass);

    // Interior: Pilot seat, rear bench, control console + 512px avionics decal, steering yoke
    const pilotBase = makeMesh('gondola_pilot_seat', makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.4), matSeat);
    pilotBase.position.set(0, L.gondolaFloorY + 0.12 * S, L.gondolaZ + 0.36 * S);
    const pilotBack = makeMesh('gondola_pilot_backrest', makeRoundedBox(0.36 * S, 0.42 * S, 0.10 * S, 0.03 * S, 2, 2.4), matSeat);
    pilotBack.position.set(0, L.gondolaFloorY + 0.36 * S, L.gondolaZ + 0.21 * S);
    pilotBack.rotation.x = -0.14;
    const rearBench = makeMesh('gondola_passenger_bench', makeRoundedBox(L.gondolaW * 0.72, 0.18 * S, 0.34 * S, 0.03 * S, 2, 2.4), matSeat);
    rearBench.position.set(0, L.gondolaFloorY + 0.14 * S, L.gondolaZ - 0.26 * S);
    const consoleMesh = makeMesh('gondola_avionics_console', makeRoundedBox(L.gondolaW * 0.76, 0.28 * S, 0.26 * S, 0.03 * S, 2, 2.4), matTrim);
    consoleMesh.position.set(0, L.gondolaFloorY + 0.24 * S, L.gondolaZ + 0.78 * S);
    fuselagePivot.add(pilotBase, pilotBack, rearBench, consoleMesh);
    mountSurfaceDecal('gondola_console_screen', consoleMesh, matConsoleDecal, [L.gondolaW * 0.62, 0.18 * S], { face: '-z', shape: 'rect', surfaceOffset: 0.005 * S });

    // 4 pairs of rigging suspension struts bridging gondola roof cleanly into envelope ventral keel & bands
    const rigZ = [L.gondolaZ + L.gondolaL * 0.38, L.gondolaZ + L.gondolaL * 0.12, L.gondolaZ - L.gondolaL * 0.14, L.gondolaZ - L.gondolaL * 0.38];
    for (const [idx, rz] of rigZ.entries()) {
        const rHere = evalEnvRadius(rz);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `rigging_strut_${idx + 1}_${tag}`,
                [sgn * L.gondolaW * 0.42, L.gondolaRoofY - 0.02 * S, rz],
                [sgn * Math.min(L.gondolaW * 0.56, rHere * 0.44), L.envY - Math.sqrt(Math.max(0.01, rHere * rHere - Math.pow(Math.min(L.gondolaW * 0.56, rHere * 0.44), 2))) + 0.06 * S, rz],
                0.026 * S, matMetal, { embed: 0.035 * S, parent: fuselagePivot }
            );
        }
    }

    // Twin landing skids + nose wheel (wheel_front_pivot)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.gondolaW * 0.48);
        const skid = makeMesh(`landing_skid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.07 * S, L.gondolaL * 0.72, 0.024 * S, 2, 2.5)), matRubber);
        skid.position.set(sx, 0.038 * S, L.gondolaZ - 0.18 * S);
        fuselagePivot.add(skid);
        for (const [kIdx, kz] of [L.gondolaZ + 0.24 * S, L.gondolaZ - 0.58 * S].entries()) {
            makeStrutBetween(`skid_strut_${tag}_${kIdx + 1}`, [sx * 0.78, L.gondolaBotY + 0.05 * S, kz], [sx, 0.045 * S, kz], 0.026 * S, matMetal, { embed: 0.025 * S, parent: fuselagePivot });
        }
    }

    const wheelZ = L.gondolaZ + L.gondolaL * 0.34;
    makeStrutBetween('nose_gear_strut', [0, L.gondolaBotY + 0.06 * S, wheelZ], [0, L.rWheel + 0.04 * S, wheelZ], 0.032 * S, matMetal, { embed: 0.025 * S, parent: fuselagePivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_gear_fork_${sgn > 0 ? 'l' : 'r'}`, [0, L.rWheel + 0.05 * S, wheelZ], [sgn * (L.wheelW * 0.58), L.rWheel, wheelZ], 0.020 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });
    }
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', fuselagePivot, [0, L.rWheel, wheelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const tireGeo = makeLatheProfile([
        [0.08 * S, -L.wheelW * 0.5], [L.rWheel * 0.92, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.32],
        [L.rWheel, L.wheelW * 0.32], [L.rWheel * 0.92, L.wheelW * 0.5], [0.08 * S, L.wheelW * 0.5]
    ], 16);
    tireGeo.rotateZ(Math.PI * 0.5);
    const rimGeo = makeLatheProfile([[0, -L.wheelW * 0.42], [L.rWheel * 0.58, -L.wheelW * 0.42], [L.rWheel * 0.58, L.wheelW * 0.42], [0, L.wheelW * 0.42]], 12);
    rimGeo.rotateZ(Math.PI * 0.5);
    wheelFrontPivot.add(makeMesh('nose_wheel_tire', tireGeo, matRubber), makeMesh('nose_wheel_rim', rimGeo, matWheelRim));
    tireGeo.dispose();
    rimGeo.dispose();

    // 3. Twin Vectored-Thrust Engine Nacelles + Spinning Propellers
    const shroudGeo = makeLatheProfile([
        [L.rProp + 0.045 * S, -0.14 * S], [L.rProp + 0.075 * S, -0.06 * S], [L.rProp + 0.075 * S, 0.10 * S],
        [L.rProp + 0.035 * S, 0.14 * S], [L.rProp + 0.020 * S, 0.10 * S], [L.rProp + 0.020 * S, -0.10 * S], [L.rProp + 0.045 * S, -0.14 * S]
    ], 18);
    shroudGeo.rotateX(Math.PI * 0.5);
    const spinnerGeo = makeLatheProfile([[0, -0.12 * S], [0.068 * S, -0.08 * S], [0.068 * S, 0.06 * S], [0, 0.18 * S]], 12);
    spinnerGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.072 * S, L.rProp * 0.92, 0.018 * S, 0.006 * S, 1, 2.5);
    bladeGeo.translate(0, L.rProp * 0.46, 0);

    const thrusterHosts = [];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(
            `engine_pylon_${side}`,
            [sgn * (L.gondolaW * 0.44), L.nacelleY + 0.04 * S, L.nacelleZ],
            [sgn * L.nacelleX, L.nacelleY, L.nacelleZ],
            [0.055 * S, 0.042 * S], matMetal, { embed: 0.04 * S, parent: fuselagePivot }
        );
        const nacPivot = markNamedPart(mountPivotAtLocal(`nacelle_${side}_pivot`, fuselagePivot, [sgn * L.nacelleX, L.nacelleY, L.nacelleZ], {
            role: 'thruster_vector', axes: ['x'], limitsDeg: { x: [-45, 90] }
        }));
        const nacPod = makeMesh(`engine_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.46 * S, 0.05 * S, 2, 2.4)), matGondola);
        const nacShroud = makeMesh(`engine_shroud_${side}`, shroudGeo, matStripe);
        nacShroud.position.set(0, 0, -0.16 * S);
        nacPivot.add(nacPod, nacShroud);
        thrusterHosts.push(nacPivot);

        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${side}_pivot`, nacPivot, [0, 0, -0.16 * S], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 420, spinAxis: 'z' }
        }));
        rotorPivot.add(makeMesh(`prop_spinner_${side}`, spinnerGeo, matMetal));
        for (let b = 0; b < 3; b++) {
            const bladeGrp = makeGroup(`prop_blade_grp_${side}_${b + 1}`);
            bladeGrp.rotation.z = (b / 3) * Math.PI * 2;
            const blade = makeMesh(`prop_blade_${side}_${b + 1}`, bladeGeo, matTrim);
            blade.rotation.y = 0.28 * sgn;
            bladeGrp.add(blade);
            rotorPivot.add(bladeGrp);
        }
    }
    shroudGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();

    // 4. Tail Stabilizers (finStyle: cruciform | x_tail | box_shroud) + Articulated Rudder & Elevators
    const rTailHull = evalEnvRadius(L.finZ);
    const finAttachR = Math.max(0.18 * S, rTailHull - 0.10 * S);
    const vFinGeo = makeLoftSurface(
        [[0, 0, 0], [0, L.finSpan * 0.5, -L.finSweep * 0.48], [0, L.finSpan, -L.finSweep]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.14 * S, chord: L.finRootChord },
            { t: 1, profile: 'airfoil', thickness: 0.055 * S, chord: L.finTipChord }
        ],
        { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );

    const finAngles = finStyle === 'x_tail'
        ? [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25]
        : [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
    const finNames = ['top', 'left', 'bottom', 'right'];

    for (let i = 0; i < 4; i++) {
        const ang = finAngles[i];
        const finHolder = makeGroup(`tail_fin_holder_${finNames[i]}`);
        finHolder.position.set(0, L.envY, L.finZ);
        finHolder.rotation.z = ang;
        const finMesh = markNamedPart(makeMesh(`tail_fin_${finNames[i]}`, vFinGeo, matStripe));
        finMesh.position.set(0, finAttachR, 0);
        finHolder.add(finMesh);
        fuselagePivot.add(finHolder);
    }
    vFinGeo.dispose();

    const rudderZ = L.finZ - L.finRootChord * 0.48;
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.envY + finAttachR + L.finSpan * 0.46, rudderZ], {
        role: 'flight_rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.finSpan * 0.78, 0.22 * S, 0.014 * S, 2, 2.5)), matGondola);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderPivot.add(rudderBlade);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * (finAttachR + L.finSpan * 0.48), L.envY, rudderZ], {
            role: 'flight_elevator', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const elevBlade = makeMesh(`elevator_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.finSpan * 0.76, 0.048 * S, 0.22 * S, 0.014 * S, 2, 2.5)), matGondola);
        elevBlade.position.set(0, 0, -0.10 * S);
        elevPivot.add(elevBlade);
    }

    if (finStyle === 'box_shroud') {
        const rShroud = finAttachR + L.finSpan * 0.88;
        const tailShroudGeo = new THREE.TorusGeometry(rShroud, 0.048 * S, 8, 28);
        const tailShroud = markNamedPart(makeMesh('tail_box_shroud_ring', tailShroudGeo, matMetal));
        tailShroud.position.set(0, L.envY, L.finZ - L.finSweep * 0.85);
        fuselagePivot.add(tailShroud);
        tailShroudGeo.dispose();
        for (let i = 0; i < 4; i++) {
            const a0 = (i / 4) * Math.PI * 2;
            const a1 = ((i + 1) / 4) * Math.PI * 2;
            const zS = L.finZ - L.finSweep * 0.85;
            makeStrutBetween(
                `tail_shroud_brace_${i + 1}`,
                [Math.cos(a0) * rShroud * 0.96, L.envY + Math.sin(a0) * rShroud * 0.96, zS],
                [Math.cos(a1) * rShroud * 0.96, L.envY + Math.sin(a1) * rShroud * 0.96, zS],
                0.020 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot }
            );
        }
    } else if (finStyle === 'x_tail') {
        const strakeDorsal = makeMesh('tail_dorsal_strake', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.26 * S, L.finRootChord * 1.15, 0.02 * S, 2, 2.5)), matTrim);
        strakeDorsal.position.set(0, L.envY + rTailHull + 0.06 * S, L.finZ + 0.14 * S);
        const strakeVentral = makeMesh('tail_ventral_bumper', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, L.finRootChord * 0.95, 0.02 * S, 2, 2.5)), matRubber);
        strakeVentral.position.set(0, L.envY - rTailHull - 0.04 * S, L.finZ + 0.10 * S);
        fuselagePivot.add(strakeDorsal, strakeVentral);
    }

    // 5. Twin Side Advertising LED Billboards (hasLedBoard) OR Flush Livery Badges
    const rBoardHull = evalEnvRadius(L.boardZ);
    if (hasLedBoard) {
        const boardX = rBoardHull + 0.08 * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = markNamedPart(makeMesh(`led_billboard_frame_${side}`, makeRecessedPanel(0.08 * S, L.boardH, L.boardL, 0.045 * S, 0.028 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim));
            frame.position.set(sgn * boardX, L.envY - 0.04 * S, L.boardZ);
            fuselagePivot.add(frame);
            mountSurfaceDecal(`led_billboard_screen_${side}`, frame, matLedDecal, [L.boardL * 0.90, L.boardH * 0.84], {
                face: sgn > 0 ? '+x' : '-x', shape: 'rect', surfaceOffset: 0.005 * S
            });

            for (const [bIdx, bzOff] of [-L.boardL * 0.34, L.boardL * 0.34].entries()) {
                const bz = L.boardZ + bzOff;
                const rAtB = evalEnvRadius(bz);
                for (const [yIdx, byOff] of [-L.boardH * 0.32, L.boardH * 0.32].entries()) {
                    makeStrutBetween(
                        `board_mount_${side}_${bIdx}_${yIdx}`,
                        [sgn * (rAtB - 0.08 * S), L.envY + byOff * 0.85, bz],
                        [sgn * (boardX - 0.02 * S), L.envY - 0.04 * S + byOff, bz],
                        0.024 * S, matMetal, { embed: 0.03 * S, parent: fuselagePivot }
                    );
                }
            }
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const badge = makeMesh(`hull_livery_plaque_${side}`, makeRoundedBox(0.04 * S, L.boardH * 0.56, L.boardL * 0.62, 0.012 * S, 2, 2.5), matStripe);
            badge.position.set(sgn * (rBoardHull + 0.005 * S), L.envY, L.boardZ);
            fuselagePivot.add(badge);
            mountSurfaceDecal(`hull_livery_decal_${side}`, badge, matLedDecal, [L.boardL * 0.56, L.boardH * 0.48], {
                face: sgn > 0 ? '+x' : '-x', shape: 'rect', surfaceOffset: 0.005 * S
            });
        }
    }

    // 6. Hero Asymmetry & Tertiary Accents: Starboard Broadcast Gimbal Camera, Port Radar Mast, Searchlight & Nav Beacons
    const gimbalPivot = markNamedPart(mountPivotAtLocal('camera_gimbal_pivot', fuselagePivot, [-L.gondolaW * 0.30, L.gondolaBotY + 0.02 * S, L.gondolaZ + L.gondolaL * 0.28], {
        role: 'camera_gimbal', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const gimbalStem = makeMesh('gimbal_mount_stem', makeRoundedBox(0.12 * S, 0.10 * S, 0.12 * S, 0.02 * S, 2, 2.5), matMetal);
    gimbalStem.position.set(0, -0.02 * S, 0);
    const gimbalBall = makeMesh('gimbal_camera_ball', makeRoundedBox(0.18 * S, 0.16 * S, 0.20 * S, 0.055 * S, 2, 2.4), matTrim);
    gimbalBall.position.set(0, -0.11 * S, 0.02 * S);
    const gimbalLens = makeMesh('gimbal_camera_lens', makeRoundedBox(0.09 * S, 0.09 * S, 0.05 * S, 0.025 * S, 2, 2.6), matGlass, false);
    gimbalLens.position.set(0, -0.11 * S, 0.11 * S);
    gimbalPivot.add(gimbalStem, gimbalBall, gimbalLens);

    const mastBase = makeMesh('port_telemetry_base', makeRoundedBox(0.14 * S, 0.10 * S, 0.22 * S, 0.025 * S, 2, 2.5), matMetal);
    mastBase.position.set(L.gondolaW * 0.32, L.gondolaRoofY + 0.04 * S, L.gondolaZ - 0.56 * S);
    const mastRod = makeStrutBetween('port_telemetry_mast', [L.gondolaW * 0.32, L.gondolaRoofY + 0.06 * S, L.gondolaZ - 0.56 * S], [L.gondolaW * 0.52, L.gondolaRoofY + 0.34 * S, L.gondolaZ - 0.68 * S], 0.014 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });
    const searchHousing = makeMesh('bow_searchlight_housing', makeRoundedBox(0.18 * S, 0.12 * S, 0.16 * S, 0.03 * S, 2, 2.5), matTrim);
    searchHousing.position.set(0, L.gondolaBotY + 0.26 * S, L.gondolaZ + L.gondolaL * 0.5 + 0.04 * S);
    const searchLens = makeMesh('bow_searchlight_lens', makeRoundedBox(0.13 * S, 0.08 * S, 0.03 * S, 0.02 * S, 2, 2.6), matSearchlight, false);
    searchLens.position.set(0, L.gondolaBotY + 0.26 * S, L.gondolaZ + L.gondolaL * 0.5 + 0.12 * S);
    fuselagePivot.add(mastBase, mastRod, searchHousing, searchLens);

    const navPort = makeMesh('nav_beacon_port_l', makeRoundedBox(0.08 * S, 0.08 * S, 0.14 * S, 0.024 * S, 2, 2.5), matNavRed, false);
    navPort.position.set(L.nacelleX + L.rProp + 0.07 * S, L.nacelleY, L.nacelleZ);
    const navStbd = makeMesh('nav_beacon_stbd_r', makeRoundedBox(0.08 * S, 0.08 * S, 0.14 * S, 0.024 * S, 2, 2.5), matNavGreen, false);
    navStbd.position.set(-(L.nacelleX + L.rProp + 0.07 * S), L.nacelleY, L.nacelleZ);
    fuselagePivot.add(navPort, navStbd);

    // 7. Standard Hardware Sockets & Analytical Physics Colliders
    addSocket('driver_seat', fuselagePivot, [0, L.gondolaFloorY + 0.18 * S, L.gondolaZ + 0.36 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', thrusterHosts[0], [0, 0, -0.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', thrusterHosts[1], [0, 0, -0.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_blimp_envelope', type: 'capsule', parentNode: fuselagePivot,
        center: [0, L.envY, 0], radius: L.rEnv * 0.96, height: L.envL * 0.92, axis: 'z', layer: 'vehicle'
    });
    addCollider({
        name: 'col_blimp_gondola', type: 'box', parentNode: fuselagePivot,
        center: [0, L.gondolaBotY + L.gondolaH * 0.5, L.gondolaZ],
        halfExtents: [L.gondolaW * 0.55, (L.gondolaH + L.gondolaBotY) * 0.5, L.gondolaL * 0.52], layer: 'vehicle'
    });
    addCollider({
        name: 'col_blimp_tail', type: 'box', parentNode: fuselagePivot,
        center: [0, L.envY, L.finZ - L.finSweep * 0.45],
        halfExtents: [finAttachR + L.finSpan * 0.92, finAttachR + L.finSpan * 0.92, L.finRootChord * 0.65], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            envelopeLength: Number(L.envL.toFixed(4)),
            cabinClearance: Number(L.gondolaBotY.toFixed(4))
        }
    });
}