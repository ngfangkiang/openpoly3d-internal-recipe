// Asset: anti_air_flak_battery | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'anti_air_flak_battery',
    name: 'Anti-Air Flak Battery',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_emplacement', 'pipe_ports'],
    sceneTags: ['anti_air', 'flak', 'turret', 'battery', 'military', 'artillery', 'radar', 'emplacement'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_slate', 'urban_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 2 },
        hasGunShield: { type: 'boolean', group: 'structure', default: true },
        hasRadarDish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Quad Flak Hero',
            values: { colorway: 'olive_drab', accentColor: '', barrelCount: 4, hasGunShield: true, hasRadarDish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Twin Field Gun',
            values: { colorway: 'desert_sand', accentColor: '', barrelCount: 2, hasGunShield: false, hasRadarDish: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Arctic Battery',
            values: { colorway: 'arctic_slate', accentColor: '', barrelCount: 4, hasGunShield: true, hasRadarDish: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Watch Stealth',
            values: { colorway: 'urban_stealth', accentColor: '#00E5FF', barrelCount: 4, hasGunShield: true, hasRadarDish: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Twin Radar',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelCount: 2, hasGunShield: true, hasRadarDish: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['field_radar_trailer', 'armored_ammo_carrier', 'sandbag_bunker_emplacement', 'mobile_sam_launcher'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_slate', 'urban_stealth'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 2, 4, 4) >= 4 ? 4 : 2;
    const hasGunShield = options.hasGunShield !== undefined ? Boolean(options.hasGunShield) : true;
    const hasRadarDish = options.hasRadarDish !== undefined ? Boolean(options.hasRadarDish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasGunShield, hasRadarDish, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4E5D46', trim: '#343B35', steel: '#9AA6B2', brass: '#D4A24C', base: '#2B2F33', seat: '#5A3A22', glow: '#FF9E2C', stripe: '#E3B23C' },
        desert_sand: { armor: '#B89B72', trim: '#5E4E3C', steel: '#A8B2BC', brass: '#D4A24C', base: '#3A352F', seat: '#4E3524', glow: '#FF9E2C', stripe: '#3A352F' },
        arctic_slate: { armor: '#8B9AA8', trim: '#3D4854', steel: '#C2CDD8', brass: '#CFA052', base: '#2D343C', seat: '#463830', glow: '#00E5FF', stripe: '#D64545' },
        urban_stealth: { armor: '#3B424C', trim: '#252A32', steel: '#8B95A2', brass: '#C99646', base: '#1E2228', seat: '#3A2E28', glow: '#00E5FF', stripe: '#E07A2E' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseH: 0.14 * S,
        rPlinth: 0.62 * S,
        outriggerReach: 1.22 * S,
        outriggerW: 0.24 * S,
        outriggerH: 0.13 * S,
        padW: 0.34 * S,
        padH: 0.07 * S,
        rSlew: 0.56 * S,
        slewH: 0.12 * S,
        turretY: 0.42 * S,
        deckW: 1.06 * S,
        deckH: 0.14 * S,
        deckD: 1.12 * S,
        trunnionLocalY: 0.58 * S,
        trunnionLocalZ: 0.08 * S,
        cradleW: 0.56 * S,
        cradleH: 0.30 * S,
        cradleD: 0.72 * S,
        barrelLen: 1.48 * S,
        rBarrelBase: 0.056 * S,
        rBarrelTip: 0.036 * S,
        recoilStroke: 0.18 * S,
        rDrum: 0.19 * S,
        rDish: 0.30 * S,
        shieldW: 1.16 * S,
        shieldH: 0.88 * S,
        shieldZ: 0.44 * S,
        muzzleZ: 1.66 * S
    });

    const matArmor = makeMat('mat_flak_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.56,
        metalness: 0.20,
        hdrMetalness: 0.42,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_flak_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.38,
        hdrMetalness: 0.68,
        microKind: 'metal'
    });
    const matSteel = makeMat('mat_flak_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotary = makeMat('mat_flak_rotary', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_flak_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matSeat = makeMat('mat_flak_seat', 'cloth_accent', {
        color: pal.seat,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matLens = makeMat('mat_flak_lens', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.78,
        depthWrite: false
    });
    const matGlow = makeMat('mat_flak_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_flak_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 18, w - 32, 22);
        ctx2d.fillRect(16, h - 40, w - 32, 22);
        ctx2d.fillStyle = '#1C2026';
        for (let i = 0; i < 6; i++) {
            const x0 = 24 + i * 44;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 18); ctx2d.lineTo(x0 + 20, 18); ctx2d.lineTo(x0 + 6, 40); ctx2d.lineTo(x0 - 14, 40);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(barrelCount >= 4 ? 'AA-04' : 'AA-02', w * 0.5, h * 0.48, w - 48);
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillText('FLAK BATTERY', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.12 });

    const matDial = makeCanvasDecal('mat_flak_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let a = 0; a < 12; a++) {
            const rad = (a / 12) * Math.PI * 2;
            ctx2d.strokeStyle = a % 3 === 0 ? pal.stripe : '#A6B2BE';
            ctx2d.lineWidth = a % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(rad) * w * 0.30, h * 0.5 + Math.sin(rad) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(rad) * w * 0.39, h * 0.5 + Math.sin(rad) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ELEV', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_trim) matByName.mat_flak_trim.color.set(p.trim);
        if (matByName.mat_flak_steel) matByName.mat_flak_steel.color.set(p.steel);
        if (matByName.mat_flak_brass) matByName.mat_flak_brass.color.set(p.brass);
        if (matByName.mat_flak_rotary) matByName.mat_flak_rotary.color.set(p.trim);
        if (matByName.mat_flak_base) matByName.mat_flak_base.color.set(p.base);
        if (matByName.mat_flak_seat) matByName.mat_flak_seat.color.set(p.seat);
        if (matByName.mat_flak_glow) {
            matByName.mat_flak_glow.color.set(g);
            setDayEmissive(matByName.mat_flak_glow, g, 0.26);
            setNightEmissive(matByName.mat_flak_glow, g, 1.55);
        }
        if (matByName.mat_flak_dial) {
            setDayEmissive(matByName.mat_flak_dial, g, 0.18);
            setNightEmissive(matByName.mat_flak_dial, g, 1.15);
        }
    });

    // ---- 1. Static Cruciform Base & Slew-Ring Pedestal (animGroup) ----
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.baseH * 0.72],
        [L.rPlinth * 0.90, L.baseH], [L.rSlew * 0.94, L.baseH],
        [L.rSlew * 0.94, L.turretY - L.slewH + 0.02 * S], [0, L.turretY - L.slewH + 0.02 * S]
    ], 16);
    const plinthMesh = markNamedPart(makeMesh('flak_base_plinth', bakeConvexEdgeHighlight(plinthGeo), matArmor));
    animGroup.add(plinthMesh);

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.48), L.slewH, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGearMesh = markNamedPart(makeMesh('flak_slew_ring_gear', slewGearGeo, matRotary));
    slewGearMesh.position.set(0, L.turretY - L.slewH * 0.5, 0);
    animGroup.add(slewGearMesh);

    const outriggerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outriggerW, L.outriggerH, L.outriggerReach * 0.78, 0.024 * S, 2, 2.5));
    const footPadGeo = makeRoundedBox(L.padW, L.padH, L.padW, 0.02 * S, 2, 2.4);
    const jackGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.16 * S],
        [0.044 * S, 0.17 * S], [0.044 * S, 0.28 * S], [0.072 * S, 0.29 * S], [0.072 * S, 0.33 * S], [0, 0.33 * S]
    ], 12);
    const baseBoltGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.6);

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const legBeam = makeMesh(`flak_outrigger_leg_${i + 1}`, outriggerBeamGeo, matArmor);
        legBeam.position.set(sa * (L.outriggerReach * 0.52), L.padH + L.outriggerH * 0.42, ca * (L.outriggerReach * 0.52));
        legBeam.rotation.y = ang;
        animGroup.add(legBeam);

        const pad = makeMesh(`flak_outrigger_pad_${i + 1}`, footPadGeo, matBase);
        pad.position.set(sa * (L.outriggerReach * 0.88), L.padH * 0.5, ca * (L.outriggerReach * 0.88));
        pad.rotation.y = ang;
        animGroup.add(pad);

        const jack = makeMesh(`flak_leveling_jack_${i + 1}`, jackGeo, matSteel);
        jack.position.set(sa * (L.outriggerReach * 0.88), L.padH * 0.85, ca * (L.outriggerReach * 0.88));
        animGroup.add(jack);

        const gusset = makeStrutBetween(
            `flak_leg_gusset_${i + 1}`,
            [sa * (L.rPlinth * 0.76), L.turretY - L.slewH - 0.02 * S, ca * (L.rPlinth * 0.76)],
            [sa * (L.outriggerReach * 0.68), L.padH + L.outriggerH * 0.72, ca * (L.outriggerReach * 0.68)],
            0.036 * S, matTrim, { embed: 0.02 * S, parent: animGroup }
        );
        if (gusset) gusset.castShadow = true;

        const bolt = makeMesh(`flak_plinth_bolt_${i + 1}`, baseBoltGeo, matBrass);
        bolt.position.set(sa * (L.rPlinth * 0.84), L.baseH + 0.01 * S, ca * (L.rPlinth * 0.84));
        animGroup.add(bolt);
    }
    outriggerBeamGeo.dispose();
    footPadGeo.dispose();
    jackGeo.dispose();
    baseBoltGeo.dispose();

    const powerBox = markNamedPart(makeMesh('flak_power_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.24 * S, 0.02 * S, 2, 2.5)), matTrim));
    powerBox.position.set(0, L.baseH + 0.08 * S, -L.rPlinth * 0.92);
    animGroup.add(powerBox);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.03 * S], [0.065 * S, 0.03 * S], [0.065 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const powerPort = makeMesh('flak_power_port', flangeGeo, matSteel);
    powerPort.rotation.x = -Math.PI * 0.5;
    powerPort.position.set(0, L.baseH + 0.08 * S, -L.rPlinth * 0.92 - 0.11 * S);
    animGroup.add(powerPort);
    flangeGeo.dispose();

    // ---- 2. 360° Turret Yaw Carriage (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckMesh = markNamedPart(makeMesh('flak_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5)), matArmor));
    deckMesh.position.set(0, L.deckH * 0.5, -0.04 * S);
    turretYaw.add(deckMesh);

    const cheekPts = [
        [-0.32 * S, 0], [0.36 * S, 0], [0.28 * S, 0.64 * S], [-0.12 * S, 0.64 * S], [-0.32 * S, 0.26 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.09 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.06 * S], [0.11 * S, -0.06 * S], [0.11 * S, 0.06 * S], [0, 0.06 * S]], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`flak_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * (L.cradleW * 0.5 + 0.055 * S), L.deckH * 0.85, 0.04 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`flak_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matBrass);
        cap.position.set(sgn * (L.cradleW * 0.5 + 0.075 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear Counterweight Bustle & Back-3/4 Detailing
    const bustleMesh = markNamedPart(makeMesh('flak_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.34 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matTrim));
    bustleMesh.position.set(0, L.deckH + 0.16 * S, -0.48 * S);
    turretYaw.add(bustleMesh);

    const stowRailGeo = makeRoundedBox(0.76 * S, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let r = 0; r < 2; r++) {
        const rail = makeMesh(`flak_bustle_rail_${r + 1}`, stowRailGeo, matSteel);
        rail.position.set(0, L.deckH + 0.10 * S + r * 0.14 * S, -0.665 * S);
        turretYaw.add(rail);
    }
    stowRailGeo.dispose();

    const dialHousing = makeMesh('flak_elev_dial_housing', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0, 0.045 * S]], 14), matTrim);
    dialHousing.rotation.x = -Math.PI * 0.5;
    dialHousing.position.set(-0.24 * S, L.deckH + 0.18 * S, -0.64 * S);
    turretYaw.add(dialHousing);
    mountSurfaceDecal('flak_elev_dial_face', bustleMesh, matDial, [0.18 * S, 0.18 * S], {
        face: '-z', shape: 'circle', offsetUV: [0.24 * S, 0.02 * S], surfaceOffset: 0.052 * S, parent: turretYaw
    });

    const statusBeaconBase = makeMesh('flak_console_lamp_base', makeRoundedBox(0.10 * S, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.5), matTrim);
    statusBeaconBase.position.set(0.28 * S, L.deckH + 0.34 * S, -0.48 * S);
    const statusBeacon = makeMesh('flak_console_lamp', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    statusBeacon.position.set(0.28 * S, L.deckH + 0.39 * S, -0.48 * S);
    turretYaw.add(statusBeaconBase, statusBeacon);

    // Asymmetric Left Side: Gunner Seat, Handwheels & Optical Rangefinder
    const seatPost = makeStrutBetween('flak_seat_post', [0.46 * S, L.deckH * 0.7, -0.22 * S], [0.56 * S, L.deckH + 0.24 * S, -0.26 * S], 0.032 * S, matTrim, { embed: 0.02 * S, parent: turretYaw });
    if (seatPost) seatPost.castShadow = true;
    const seatPan = markNamedPart(makeMesh('flak_gunner_seat', makeRoundedBox(0.32 * S, 0.08 * S, 0.30 * S, 0.028 * S, 2, 2.3), matSeat));
    seatPan.position.set(0.56 * S, L.deckH + 0.26 * S, -0.26 * S);
    const seatBack = makeMesh('flak_gunner_backrest', makeRoundedBox(0.30 * S, 0.28 * S, 0.07 * S, 0.024 * S, 2, 2.3), matSeat);
    seatBack.position.set(0.56 * S, L.deckH + 0.42 * S, -0.39 * S);
    seatBack.rotation.x = -0.14;
    turretYaw.add(seatPan, seatBack);

    const wheelRimGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 14);
    const crankWheel = makeMesh('flak_elevation_handwheel', wheelRimGeo, matSteel);
    crankWheel.position.set(0.45 * S, L.deckH + 0.38 * S, 0.06 * S);
    crankWheel.rotation.y = Math.PI * 0.5;
    turretYaw.add(crankWheel);
    wheelRimGeo.dispose();

    const sightBody = markNamedPart(makeMesh('flak_optical_sight', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.28 * S, 0.022 * S, 2, 2.5)), matTrim));
    sightBody.position.set(0.44 * S, L.trunnionLocalY + 0.16 * S, 0.12 * S);
    const sightLens = makeMesh('flak_sight_lens', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.04 * S], [0, 0.04 * S]], 12), matLens);
    sightLens.rotation.x = Math.PI * 0.5;
    sightLens.position.set(0.44 * S, L.trunnionLocalY + 0.16 * S, 0.25 * S);
    const sightReticle = makeMesh('flak_sight_reticle', new THREE.SphereGeometry(0.028 * S, 8, 6), matGlow, false);
    sightReticle.position.set(0.44 * S, L.trunnionLocalY + 0.16 * S, 0.23 * S);
    turretYaw.add(sightBody, sightLens, sightReticle);

    // Asymmetric Right Side: Rotary Ammo Drum & Brass Feed Chute
    const drumGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rDrum, -0.14 * S], [L.rDrum, 0.14 * S], [0, 0.14 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('flak_ammo_drum', bakeConvexEdgeHighlight(drumGeo), matArmor));
    ammoDrum.position.set(-0.56 * S, L.deckH + 0.30 * S, -0.02 * S);
    const drumHub = makeMesh('flak_ammo_drum_hub', makeRoundedBox(0.32 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5), matBrass);
    drumHub.position.set(-0.56 * S, L.deckH + 0.30 * S, -0.02 * S);
    const feedChute = makeMesh('flak_ammo_feed_chute', makeRoundedBox(0.24 * S, 0.10 * S, 0.18 * S, 0.018 * S, 2, 2.5), matBrass);
    feedChute.position.set(-0.42 * S, L.deckH + 0.42 * S, 0.06 * S);
    feedChute.rotation.z = -0.45;
    turretYaw.add(ammoDrum, drumHub, feedChute);
    drumGeo.dispose();

    // Optional Armored Gun Shield (structure knob)
    if (hasGunShield) {
        const shieldMain = markNamedPart(makeMesh('flak_gun_shield', bakeConvexEdgeHighlight(makeRecessedPanel(L.shieldW, L.shieldH, 0.09 * S, 0.08 * S, 0.028 * S, 0.016 * S, { face: '+z' })), matArmor));
        shieldMain.position.set(0, L.deckH + L.shieldH * 0.46, L.shieldZ);
        shieldMain.rotation.x = -0.22;
        turretYaw.add(shieldMain);

        const shieldBraceL = makeStrutBetween('flak_shield_brace_l', [0.42 * S, L.deckH + 0.06 * S, 0.24 * S], [0.46 * S, L.deckH + 0.48 * S, L.shieldZ - 0.04 * S], 0.024 * S, matTrim, { embed: 0.02 * S, parent: turretYaw });
        const shieldBraceR = makeStrutBetween('flak_shield_brace_r', [-0.42 * S, L.deckH + 0.06 * S, 0.24 * S], [-0.46 * S, L.deckH + 0.48 * S, L.shieldZ - 0.04 * S], 0.024 * S, matTrim, { embed: 0.02 * S, parent: turretYaw });
        if (shieldBraceL) shieldBraceL.castShadow = true;
        if (shieldBraceR) shieldBraceR.castShadow = true;

        const visorSlit = makeMesh('flak_shield_visor_frame', makeRoundedBox(0.24 * S, 0.10 * S, 0.05 * S, 0.012 * S, 1, 2.5), matTrim);
        visorSlit.position.set(0.36 * S, L.deckH + 0.62 * S, L.shieldZ + 0.02 * S);
        visorSlit.rotation.x = -0.22;
        turretYaw.add(visorSlit);

        mountSurfaceDecal('flak_shield_stencil', shieldMain, matStencil, [0.34 * S, 0.34 * S], {
            face: '+z', offsetUV: [-0.30 * S, -0.06 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: turretYaw
        });
    } else {
        mountSurfaceDecal('flak_deck_stencil', deckMesh, matStencil, [0.30 * S, 0.30 * S], {
            face: '+y', offsetUV: [0, -0.34 * S], surfaceOffset: 0.005 * S, parent: turretYaw
        });
    }

    // Optional Spinning Target-Acquisition Radar Dish (structure knob -> rotor_pivot)
    if (hasRadarDish) {
        const mastBase = makeMesh('flak_radar_mast', makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.052 * S, 0.56 * S], [0.072 * S, 0.58 * S], [0.072 * S, 0.64 * S], [0, 0.64 * S]
        ], 12), matTrim);
        mastBase.position.set(-0.32 * S, L.deckH + 0.30 * S, -0.50 * S);
        turretYaw.add(mastBase);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [-0.32 * S, L.deckH + 0.96 * S, -0.50 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.35, 0.02 * S], [L.rDish * 0.78, 0.08 * S], [L.rDish, 0.14 * S],
            [L.rDish * 0.96, 0.155 * S], [L.rDish * 0.68, 0.095 * S], [0, 0.032 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.44);
        const dishMesh = markNamedPart(makeMesh('flak_radar_dish', bakeConvexEdgeHighlight(dishGeo), matRotary));
        rotorPivot.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('flak_radar_feed_horn', makeRoundedBox(0.05 * S, 0.05 * S, 0.18 * S, 0.012 * S, 1, 2.5), matSteel);
        feedHorn.position.set(0, 0.02 * S, 0.12 * S);
        const radarBeacon = makeMesh('flak_radar_beacon', new THREE.SphereGeometry(0.034 * S, 8, 6), matGlow, false);
        radarBeacon.position.set(0, 0.02 * S, 0.22 * S);
        rotorPivot.add(feedHorn, radarBeacon);
    }

    // ---- 3. Elevating Gun Cradle (barrel_pitch_pivot -> barrel_pitch_offset -> recoil_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-0.42, 0, 0] });

    const cradleBox = markNamedPart(makeMesh('flak_gun_cradle', bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.03 * S, 2, 2.5)), matTrim));
    cradleBox.position.set(0, 0, 0.06 * S);
    barrelPitchOffset.add(cradleBox);

    const recupGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.56 * S], [0.036 * S, 0.58 * S], [0.036 * S, 0.72 * S], [0, 0.72 * S]], 12);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const recup = makeMesh(`flak_recuperator_${sgn > 0 ? 'l' : 'r'}`, recupGeo, matSteel);
        recup.position.set(sgn * 0.14 * S, -L.cradleH * 0.44, 0.16 * S);
        barrelPitchOffset.add(recup);
    }
    recupGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    const barrelProfileGeo = makeLatheProfile([
        [0, 0], [L.rBarrelBase * 1.32, 0], [L.rBarrelBase * 1.32, 0.24 * S],
        [L.rBarrelBase * 1.08, 0.26 * S], [L.rBarrelBase * 1.08, 0.46 * S],
        [L.rBarrelBase * 0.92, 0.48 * S], [L.rBarrelTip, L.barrelLen - 0.14 * S],
        [L.rBarrelTip * 1.55, L.barrelLen], [L.rBarrelTip * 1.32, L.barrelLen],
        [L.rBarrelTip * 0.65, L.barrelLen - 0.09 * S], [0, L.barrelLen - 0.09 * S]
    ], 14);
    barrelProfileGeo.rotateX(Math.PI * 0.5);

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, 0.34 * S, 0.02 * S, 2, 2.5));
    const clampGeo = makeRoundedBox(L.cradleW * 0.84, 0.055 * S, 0.075 * S, 0.012 * S, 1, 2.5);

    const barrelOffsets = barrelCount >= 4
        ? [[-0.14 * S, 0.08 * S], [0.14 * S, 0.08 * S], [-0.14 * S, -0.08 * S], [0.14 * S, -0.08 * S]]
        : [[-0.14 * S, 0.02 * S], [0.14 * S, 0.02 * S]];

    for (let b = 0; b < barrelOffsets.length; b++) {
        const [bx, by] = barrelOffsets[b];
        const breech = makeMesh(`flak_breech_${b + 1}`, breechGeo, matArmor);
        breech.position.set(bx, by, 0.02 * S);
        const barrel = markNamedPart(makeMesh(`flak_barrel_${b + 1}`, barrelProfileGeo, matSteel));
        barrel.position.set(bx, by, 0.18 * S);
        recoilPivot.add(breech, barrel);
    }
    barrelProfileGeo.dispose();
    breechGeo.dispose();

    const midClamp = makeMesh('flak_barrel_clamp_mid', clampGeo, matBrass);
    midClamp.position.set(0, barrelCount >= 4 ? 0 : 0.02 * S, 0.72 * S);
    const fwdClamp = makeMesh('flak_barrel_clamp_fwd', clampGeo, matTrim);
    fwdClamp.position.set(0, barrelCount >= 4 ? 0 : 0.02 * S, 1.18 * S);
    recoilPivot.add(midClamp, fwdClamp);
    clampGeo.dispose();

    // ---- 4. Sockets & Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, barrelCount >= 4 ? 0 : 0.02 * S, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('seat_point_1', turretYaw, [0.56 * S, L.deckH + 0.30 * S, -0.26 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('port_a', animGroup, [0, L.baseH + 0.08 * S, -L.rPlinth * 0.92 - 0.21 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinthMesh, { name: 'col_flak_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(deckMesh, { name: 'col_flak_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_flak_barrels', type: 'box', parentNode: barrelPitchOffset, layer: 'mechanism' });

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