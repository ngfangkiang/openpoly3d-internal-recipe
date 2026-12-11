// Asset: twin_rotor_cargo_chopper | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Tandem twin-rotor heavy-lift cargo helicopter with counter-rotating 3-blade airfoil rotors,
// articulated rear cargo ramp with telescoping pistons, quad wheeled undercarriage, and optional belly cargo pod.

export const meta = {
    id: 'twin_rotor_cargo_chopper',
    name: 'Twin Rotor Cargo Chopper',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flying_aircraft', 'openable_cargo_ramp'],
    sceneTags: ['helicopter', 'chopper', 'twin_rotor', 'cargo', 'military', 'aircraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'rescue_amber', 'arctic_logistics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.8, max: 7.2, step: 0.2 },
        hasCargoPod: { type: 'boolean', group: 'structure', default: true },
        rampOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Tactical', values: { colorway: 'olive_tactical', accentColor: '', fuselageLength: 6.4, hasCargoPod: true, rampOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rescue', values: { colorway: 'rescue_amber', accentColor: '', fuselageLength: 5.8, hasCargoPod: false, rampOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Lifter Open', values: { colorway: 'olive_tactical', accentColor: '', fuselageLength: 7.2, hasCargoPod: true, rampOpen: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_logistics', accentColor: '#00E5FF', fuselageLength: 6.6, hasCargoPod: true, rampOpen: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Ramp Down', values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', fuselageLength: 6.2, hasCargoPod: false, rampOpen: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_tactical_apc', 'radar_command_truck', 'mobile_fuel_bowser', 'helipad_landing_deck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeRecessedPanel,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'rescue_amber', 'arctic_logistics'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 5.8, 7.2, 6.4);
    const hasCargoPod = options.hasCargoPod !== undefined ? Boolean(options.hasCargoPod) : true;
    const rampOpen = clamp(options.rampOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasCargoPod, rampOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: {
            body: '#4A5744', secondary: '#343D31', trim: '#252A2E', metal: '#8E99A4',
            brass: '#D4A24C', stripe: '#E8B838', crate: '#6B5A3E', light: '#FFCC66', code: 'CH-470'
        },
        rescue_amber: {
            body: '#E86A28', secondary: '#EEF4F8', trim: '#232830', metal: '#A6B2BE',
            brass: '#D4A24C', stripe: '#FFD23F', crate: '#364552', light: '#FFF2B2', code: 'SAR-04'
        },
        arctic_logistics: {
            body: '#DCE6EE', secondary: '#526272', trim: '#222932', metal: '#9AA8B6',
            brass: '#C9963E', stripe: '#E04836', crate: '#48596A', light: '#00E5FF', code: 'ARC-07'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const lightHex = resolveHex(accentColor, pal.light);

    const fusLen = fuselageLength * S;
    const halfL = fusLen * 0.5;
    const L = strictLayout({
        S, fusLen, halfL,
        fusW: 1.62 * S, fusHalfW: 0.81 * S,
        sponsonX: 0.94 * S, sponsonW: 0.42 * S, sponsonH: 0.56 * S, sponsonLen: fusLen * 0.56,
        bellyY: 0.58 * S, cabinFloorY: 0.66 * S, beltlineY: 1.28 * S, roofY: 1.98 * S,
        rWheel: 0.24 * S, tireW: 0.16 * S,
        frontGearZ: halfL * 0.46, rearGearZ: -halfL * 0.42,
        frontTrackX: 0.96 * S, rearTrackX: 0.98 * S,
        frontRotorZ: halfL * 0.48, rearRotorZ: -halfL * 0.72,
        frontHubY: 2.52 * S, rearHubY: 3.04 * S,
        rRotor: 2.10 * S, rHub: 0.22 * S,
        rampHingeZ: -halfL * 0.82, rampLen: 1.12 * S, rampW: 1.18 * S,
        rEngine: 0.24 * S, engineX: 0.88 * S, engineY: 1.92 * S, engineZ: -halfL * 0.54,
        rFlir: 0.14 * S, rBeacon: 0.055 * S, rDrum: 0.095 * S,
        hasCargoPod, rampOpen
    });

    const roughArmor = roleProfile?.roughnessLadder?.armorOrPaint ?? 0.44;
    const matBody = makeMat('mat_chopper_body', 'primary_surface', { color: pal.body, roughness: roughArmor, metalness: 0.12, microKind: 'panel_lines' });
    const matSec = makeMat('mat_chopper_sec', 'primary_surface', { color: pal.secondary, roughness: 0.48, metalness: 0.10, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave' });
    const matInterior = makeMat('mat_chopper_interior', 'secondary_trim', { color: '#262B31', roughness: 0.86, metalness: 0.04 });
    const matMetal = makeMat('mat_chopper_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', { color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matBrass = makeMat('mat_chopper_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matStripe = makeMat('mat_chopper_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.42, metalness: 0.06 });
    const matCrate = makeMat('mat_chopper_crate', 'wood_natural', { color: pal.crate, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matBlade = makeMat('mat_chopper_blade', 'secondary_trim', { color: '#282E36', roughness: 0.46, metalness: 0.18, microKind: 'carbon_weave' });
    const matTire = makeMat('mat_chopper_tire', 'secondary_trim', { color: '#1D2127', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_chopper_rim', 'metal_hardware', { color: '#9AA4B0', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotorDisc = makeMat('mat_chopper_rotor_disc', 'metal_hardware', { color: '#68707A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', { color: '#7BC8E8', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_chopper_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_chopper_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.28, nightEmissive: '#FF3344', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_chopper_nav_green', 'emissive_core', {
        color: '#22EE66', roughness: 0.14, metalness: 0.05,
        emissive: '#22EE66', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#22EE66', dayEmissiveIntensity: 0.28, nightEmissive: '#22EE66', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('mat_chopper_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, h * 0.62, w - 48, 22);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(106, h * 0.34, 48, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(106, h * 0.34 - 28);
        ctx.lineTo(132, h * 0.34 + 20);
        ctx.lineTo(80, h * 0.34 + 20);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F4F8FC';
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 180, h * 0.36, w - 200);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.06, transparent: true });

    const roofDecalMat = makeCanvasDecal('mat_chopper_roof_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION ROTOR', w * 0.5, h * 0.38, w - 64);
        ctx.fillStyle = '#F4F8FC';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText('NO STEP', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, roughness: 0.5, metalness: 0.04, transparent: true });

    const mfdDecalMat = makeCanvasDecal('mat_chopper_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0D171F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w * 0.44, h - 32);
        ctx.strokeRect(w * 0.52, 16, w * 0.44, h - 32);
        ctx.beginPath();
        ctx.arc(w * 0.24 + 8, h * 0.5, h * 0.26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = lightHex;
        ctx.fillRect(w * 0.56, h * 0.32, w * 0.34, 16);
        ctx.fillRect(w * 0.56, h * 0.54, w * 0.24, 16);
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RPM 100%', w * 0.56, h * 0.78, w * 0.36);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.05, transparent: false,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.42, nightEmissive: lightHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_chopper_body) matByName.mat_chopper_body.color.set(p.body);
        if (matByName.mat_chopper_sec) matByName.mat_chopper_sec.color.set(p.secondary);
        if (matByName.mat_chopper_stripe) matByName.mat_chopper_stripe.color.set(p.stripe);
        if (matByName.mat_chopper_crate) matByName.mat_chopper_crate.color.set(p.crate);
        if (matByName.mat_chopper_light) {
            matByName.mat_chopper_light.color.set(lx);
            setDayEmissive(matByName.mat_chopper_light, lx, 0.32);
            setNightEmissive(matByName.mat_chopper_light, lx, 1.55);
        }
        if (matByName.mat_chopper_mfd) {
            setDayEmissive(matByName.mat_chopper_mfd, lx, 0.42);
            setNightEmissive(matByName.mat_chopper_mfd, lx, 1.25);
        }
    });

    const makeFusSec = (hw, yBot, yTop, chineH) => [
        [-hw * 0.68, yBot], [hw * 0.68, yBot],
        [hw, yBot + chineH], [hw, yTop - chineH * 1.1],
        [hw * 0.74, yTop], [-hw * 0.74, yTop],
        [-hw, yTop - chineH * 1.1], [-hw, yBot + chineH]
    ];
    const sRearBay = makeFusSec(L.fusHalfW * 0.88, L.bellyY + 0.12 * S, L.roofY - 0.14 * S, 0.22 * S);
    const sMid = makeFusSec(L.fusHalfW, L.bellyY, L.roofY, 0.26 * S);
    const sCockpit = makeFusSec(L.fusHalfW * 0.94, L.bellyY + 0.04 * S, L.roofY - 0.06 * S, 0.24 * S);
    const sNoseBase = makeFusSec(L.fusHalfW * 0.66, L.bellyY + 0.18 * S, L.beltlineY + 0.12 * S, 0.18 * S);
    const sNoseTip = makeFusSec(L.fusHalfW * 0.28, L.bellyY + 0.34 * S, L.beltlineY - 0.10 * S, 0.10 * S);

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-12, 12] }
    }));

    const fusGeo = makeLoftSurface(
        [
            [0, 0, -L.halfL * 0.80], [0, 0, -L.halfL * 0.52],
            [0, 0, L.halfL * 0.48], [0, 0, L.halfL * 0.64],
            [0, 0, L.halfL * 0.86], [0, 0, L.halfL * 0.98]
        ],
        [
            { t: 0.0, profile: sRearBay },
            { t: 0.18, profile: sMid },
            { t: 0.72, profile: sMid },
            { t: 0.82, profile: sCockpit },
            { t: 0.94, profile: sNoseBase },
            { t: 1.0, profile: sNoseTip }
        ],
        { tubularSeg: 26, radialSeg: 16, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const fusMesh = markNamedPart(makeMesh('chopper_fuselage', fusGeo, matBody));
    fuselagePivot.add(fusMesh);
    fusGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.02 * S], [0.28 * S, 0.10 * S],
        [0.24 * S, 0.24 * S], [0.12 * S, 0.34 * S], [0, 0.38 * S]
    ], 14);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radome = makeMesh('nose_radome', radomeGeo, matTrim);
    radome.position.set(0, L.bellyY + 0.44 * S, L.halfL * 0.94);
    fuselagePivot.add(radome);
    radomeGeo.dispose();

    const noseLightHousing = makeMesh('nose_spotlight_housing', makeRoundedBox(0.24 * S, 0.12 * S, 0.12 * S, 0.02 * S, 2, 2.4), matTrim);
    noseLightHousing.position.set(0, L.bellyY + 0.22 * S, L.halfL * 0.92);
    const noseLightLens = makeMesh('nose_spotlight_lens', makeRoundedBox(0.18 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.6), matLight, false);
    noseLightLens.position.set(0, L.bellyY + 0.22 * S, L.halfL * 0.985);
    fuselagePivot.add(noseLightHousing, noseLightLens);

    const cockpitCanopyZ = L.halfL * 0.70;
    const cockpitCanopyY = L.beltlineY + 0.28 * S;
    const canopyShell = makeMesh('cockpit_windshield_glass', makeRoundedBox(L.fusW * 0.88, 0.56 * S, 0.88 * S, 0.12 * S, 3, 2.3, 0.84), matGlass, false);
    canopyShell.position.set(0, cockpitCanopyY, cockpitCanopyZ);
    canopyShell.rotation.x = 0.22;
    const chinGlass = makeMesh('cockpit_chin_glass', makeRoundedBox(L.fusW * 0.74, 0.24 * S, 0.42 * S, 0.05 * S, 2, 2.4), matGlass, false);
    chinGlass.position.set(0, L.bellyY + 0.38 * S, L.halfL * 0.82);
    chinGlass.rotation.x = -0.35;
    fuselagePivot.add(canopyShell, chinGlass);

    const browFrame = makeMesh('cockpit_brow_frame', makeRoundedBox(L.fusW * 0.92, 0.10 * S, 0.92 * S, 0.03 * S, 2, 2.4), matSec);
    browFrame.position.set(0, L.roofY - 0.09 * S, L.halfL * 0.64);
    fuselagePivot.add(browFrame);

    for (const mx of [-0.42 * S, 0, 0.42 * S]) {
        makeStrutBetween(`cockpit_mullion_${mx > 0 ? 'l' : mx < 0 ? 'r' : 'c'}`,
            [mx, L.beltlineY - 0.02 * S, L.halfL * 0.84],
            [mx * 0.86, L.roofY - 0.10 * S, L.halfL * 0.58],
            0.026 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot }
        );
    }

    const dashPanel = makeMesh('cockpit_dash_console', makeRoundedBox(L.fusW * 0.68, 0.22 * S, 0.36 * S, 0.03 * S, 2, 2.5), matInterior);
    dashPanel.position.set(0, L.beltlineY - 0.16 * S, L.halfL * 0.70);
    fuselagePivot.add(dashPanel);
    mountSurfaceDecal('decal_cockpit_mfd', dashPanel, mfdDecalMat, [L.fusW * 0.56, 0.16 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBase = makeMesh(`pilot_seat_${tag}`, makeRoundedBox(0.38 * S, 0.14 * S, 0.40 * S, 0.03 * S, 2, 2.4), matInterior);
        seatBase.position.set(sgn * 0.30 * S, L.cabinFloorY + 0.18 * S, L.halfL * 0.56);
        const seatBack = makeMesh(`pilot_seat_back_${tag}`, makeRoundedBox(0.36 * S, 0.54 * S, 0.12 * S, 0.03 * S, 2, 2.4), matInterior);
        seatBack.position.set(sgn * 0.30 * S, L.cabinFloorY + 0.46 * S, L.halfL * 0.50);
        seatBack.rotation.x = -0.14;
        const stick = makeStrutBetween(`cyclic_stick_${tag}`,
            [sgn * 0.30 * S, L.cabinFloorY + 0.10 * S, L.halfL * 0.64],
            [sgn * 0.30 * S, L.cabinFloorY + 0.42 * S, L.halfL * 0.62],
            0.018 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot }
        );
        fuselagePivot.add(seatBase, seatBack, stick);
    }

    const spineGeo = makeLoftSurface(
        [[0, L.roofY - 0.06 * S, -L.halfL * 0.72], [0, L.roofY - 0.04 * S, 0], [0, L.roofY - 0.06 * S, L.frontRotorZ + 0.24 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.28 * S, scaleY: 0.42 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.36 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.26 * S, scaleY: 0.40 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, closed: true, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const spineMesh = markNamedPart(makeMesh('dorsal_driveshaft_tunnel', spineGeo, matSec));
    fuselagePivot.add(spineMesh);
    spineGeo.dispose();

    const roofStencilHost = makeMesh('dorsal_stencil_plate', makeRoundedBox(0.62 * S, 0.04 * S, 1.08 * S, 0.01 * S, 1, 2.6), matSec);
    roofStencilHost.position.set(0, L.roofY + 0.19 * S, -0.12 * S);
    fuselagePivot.add(roofStencilHost);
    mountSurfaceDecal('decal_roof_caution', roofStencilHost, roofDecalMat, [0.54 * S, 0.92 * S], { face: '+y', surfaceOffset: 0.0045 });

    const frontPylonGeo = makeLoftSurface(
        [[0, L.roofY - 0.08 * S, L.frontRotorZ], [0, L.frontHubY - 0.16 * S, L.frontRotorZ]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.68 * S, chord: 1.24 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.50 * S, chord: 0.88 * S }
        ],
        { tubularSeg: 8, radialSeg: 14, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const frontPylon = markNamedPart(makeMesh('front_rotor_pylon', frontPylonGeo, matSec));
    fuselagePivot.add(frontPylon);
    frontPylonGeo.dispose();

    const rearPylonGeo = makeLoftSurface(
        [
            [0, L.roofY - 0.18 * S, L.rearRotorZ + 0.14 * S],
            [0, L.roofY + 0.42 * S, L.rearRotorZ + 0.04 * S],
            [0, L.rearHubY - 0.16 * S, L.rearRotorZ]
        ],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.92 * S, chord: 1.56 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.72 * S, chord: 1.26 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.54 * S, chord: 0.94 * S }
        ],
        { tubularSeg: 10, radialSeg: 16, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const rearPylon = markNamedPart(makeMesh('rear_rotor_pylon', rearPylonGeo, matSec));
    fuselagePivot.add(rearPylon);
    rearPylonGeo.dispose();

    const rearBayFrame = makeMesh('rear_cargo_bay_alcove', makeRecessedPanel(L.rampW + 0.16 * S, 1.08 * S, 0.52 * S, 0.11 * S, 0.40 * S, 0.02 * S, { upAxis: '-z' }), matInterior);
    rearBayFrame.position.set(0, L.cabinFloorY + 0.54 * S, L.rampHingeZ + 0.24 * S);
    const rearBayFloor = makeMesh('rear_cargo_deck_floor', makeRoundedBox(L.rampW, 0.07 * S, 0.78 * S, 0.015 * S, 1, 2.6), matTrim);
    rearBayFloor.position.set(0, L.cabinFloorY + 0.02 * S, L.rampHingeZ + 0.38 * S);
    fuselagePivot.add(rearBayFrame, rearBayFloor);

    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', fuselagePivot, [0, L.cabinFloorY + 0.02 * S, L.rampHingeZ], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: 0
    }));
    const rampOffset = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [-L.rampOpen * 1.66, 0, 0] });
    const rampDoor = makeMesh('rear_cargo_ramp_door', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampLen, 0.10 * S, 0.022 * S, 2, 2.5)), matSec);
    rampDoor.position.set(0, L.rampLen * 0.5, -0.02 * S);
    const rampTread = makeMesh('rear_cargo_ramp_tread', makeRoundedBox(L.rampW * 0.86, L.rampLen * 0.84, 0.03 * S, 0.008 * S, 1, 2.6), matTrim);
    rampTread.position.set(0, L.rampLen * 0.5, 0.042 * S);
    const rampLip = makeMesh('rear_cargo_ramp_lip', makeRoundedBox(L.rampW * 0.94, 0.12 * S, 0.07 * S, 0.015 * S, 1, 2.6), matStripe);
    rampLip.position.set(0, L.rampLen - 0.04 * S, -0.02 * S);
    rampOffset.add(rampDoor, rampTread, rampLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `ramp_piston_${tag}`, fuselagePivot,
            [sgn * (L.rampW * 0.44), L.cabinFloorY + 0.86 * S, L.rampHingeZ + 0.24 * S],
            rampOffset,
            [sgn * (L.rampW * 0.42), L.rampLen * 0.52, 0.04 * S],
            [0.030 * S, 0.018 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`fuel_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sponsonW, L.sponsonH, L.sponsonLen, 0.09 * S, 2, 2.35)), matSec);
        sponson.position.set(sgn * L.sponsonX, L.bellyY + L.sponsonH * 0.5 + 0.04 * S, 0.06 * S);
        fuselagePivot.add(sponson);

        const vent = makeMesh(`sponson_vent_${tag}`, makeRecessedPanel(0.08 * S, 0.26 * S, 0.72 * S, 0.024 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        vent.position.set(sgn * (L.sponsonX + L.sponsonW * 0.5 - 0.01 * S), L.bellyY + L.sponsonH * 0.56, -0.24 * S);
        fuselagePivot.add(vent);

        const navHousing = makeMesh(`nav_housing_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.16 * S, 0.02 * S, 1, 2.5), matTrim);
        navHousing.position.set(sgn * (L.sponsonX + L.sponsonW * 0.5 + 0.02 * S), L.bellyY + L.sponsonH * 0.52, L.sponsonLen * 0.42);
        const navBulb = makeMesh(`nav_strobe_${tag}`, makeRoundedBox(0.05 * S, 0.06 * S, 0.09 * S, 0.015 * S, 1, 2.6), sgn > 0 ? matNavRed : matNavGreen, false);
        navBulb.position.set(sgn * (L.sponsonX + L.sponsonW * 0.5 + 0.05 * S), L.bellyY + L.sponsonH * 0.52, L.sponsonLen * 0.44);
        fuselagePivot.add(navHousing, navBulb);

        for (let wi = 0; wi < 4; wi++) {
            const wz = (-0.32 + wi * 0.22) * L.fusLen;
            const winFrame = makeMesh(`cabin_porthole_frame_${tag}_${wi}`, makeRoundedBox(0.06 * S, 0.24 * S, 0.26 * S, 0.05 * S, 2, 2.2), matTrim);
            winFrame.position.set(sgn * (L.fusHalfW - 0.005 * S), L.beltlineY + 0.18 * S, wz);
            const winPane = makeMesh(`cabin_porthole_glass_${tag}_${wi}`, makeRoundedBox(0.03 * S, 0.17 * S, 0.19 * S, 0.035 * S, 1, 2.3), matGlass, false);
            winPane.position.set(sgn * (L.fusHalfW + 0.016 * S), L.beltlineY + 0.18 * S, wz);
            fuselagePivot.add(winFrame, winPane);
        }

        const decalHost = makeMesh(`livery_plate_${tag}`, makeRoundedBox(0.03 * S, 0.44 * S, 1.06 * S, 0.006 * S, 1, 2.6), matBody);
        decalHost.position.set(sgn * (L.fusHalfW + 0.004 * S), L.beltlineY + 0.34 * S, -0.06 * S);
        fuselagePivot.add(decalHost);
        mountSurfaceDecal(`decal_livery_${tag}`, decalHost, sideDecalMat, [0.96 * S, 0.40 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 });
    }

    const engGeo = makeLatheProfile([
        [0, 0], [L.rEngine * 0.72, 0.02 * S], [L.rEngine * 0.96, 0.14 * S],
        [L.rEngine, 0.42 * S], [L.rEngine * 0.98, 1.04 * S],
        [L.rEngine * 0.80, 1.30 * S], [0, 1.34 * S]
    ], 14);
    engGeo.rotateX(Math.PI * 0.5);
    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rEngine * 0.58, 0.02 * S], [L.rEngine * 0.52, 0.28 * S], [0, 0.28 * S]
    ], 12);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = markNamedPart(makeMesh(`turboshaft_pod_${tag}`, engGeo, matSec));
        pod.position.set(sgn * L.engineX, L.engineY, L.engineZ - 0.64 * S);
        const intakeRing = makeMesh(`engine_intake_ring_${tag}`, makeRoundedBox(L.rEngine * 1.5, L.rEngine * 1.5, 0.12 * S, 0.06 * S, 2, 2.2), matTrim);
        intakeRing.position.set(sgn * L.engineX, L.engineY, L.engineZ + 0.66 * S);
        const nozzle = makeMesh(`engine_exhaust_nozzle_${tag}`, nozzleGeo, matMetal);
        nozzle.position.set(sgn * L.engineX, L.engineY, L.engineZ - 0.66 * S);
        makeStrutBetween(`engine_mount_strut_${tag}`,
            [sgn * 0.36 * S, L.engineY - 0.04 * S, L.engineZ],
            [sgn * L.engineX, L.engineY, L.engineZ],
            0.075 * S, matTrim, { embed: 0.04 * S, parent: fuselagePivot }
        );
        fuselagePivot.add(pod, intakeRing, nozzle);
    }
    engGeo.dispose();
    nozzleGeo.dispose();

    const bladeGeo = makeLoftSurface(
        [[0, 0, 0.14 * S], [0, 0, L.rRotor * 0.55], [0, 0, L.rRotor]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.24 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.045 * S, chord: 0.22 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.18 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const mastGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.15 * S, 0.24 * S],
        [L.rHub, 0.28 * S], [L.rHub, 0.42 * S], [0.14 * S, 0.48 * S], [0, 0.50 * S]
    ], 14);
    for (const [rTag, rZ, rY, rpm] of [
        ['front', L.frontRotorZ, L.frontHubY, 180],
        ['rear', L.rearRotorZ, L.rearHubY, -180]
    ]) {
        const rPivot = markNamedPart(mountPivotAtLocal(`rotor_${rTag}_pivot`, fuselagePivot, [0, rY, rZ], {
            role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: rpm, spinAxis: 'y' }
        }));
        const hubMesh = makeMesh(`rotor_${rTag}_hub`, mastGeo, matMetal);
        hubMesh.position.set(0, -0.28 * S, 0);
        const swashplate = makeMesh(`rotor_${rTag}_swashplate`, makeRoundedBox(0.36 * S, 0.06 * S, 0.36 * S, 0.08 * S, 2, 2.2), matBrass);
        swashplate.position.set(0, -0.10 * S, 0);
        rPivot.add(hubMesh, swashplate);

        const phaseOffset = rTag === 'rear' ? Math.PI / 3 : 0;
        for (let b = 0; b < 3; b++) {
            const ang = phaseOffset + (b * Math.PI * 2) / 3;
            const bHolder = makeGroup(`rotor_${rTag}_blade_holder_${b}`);
            bHolder.rotation.y = ang;
            const cuff = makeMesh(`rotor_${rTag}_cuff_${b}`, makeRoundedBox(0.16 * S, 0.09 * S, 0.26 * S, 0.025 * S, 2, 2.4), matMetal);
            cuff.position.set(0, 0.04 * S, 0.22 * S);
            const blade = makeMesh(`rotor_${rTag}_blade_${b}`, bladeGeo, matBlade);
            blade.position.set(0, 0.04 * S, 0.14 * S);
            const tipStripe = makeMesh(`rotor_${rTag}_tip_${b}`, makeRoundedBox(0.20 * S, 0.040 * S, 0.18 * S, 0.01 * S, 1, 2.5), matStripe);
            tipStripe.position.set(0, 0.04 * S, L.rRotor - 0.04 * S);
            bHolder.add(cuff, blade, tipStripe);
            rPivot.add(bHolder);
        }
    }
    bladeGeo.dispose();
    mastGeo.dispose();

    for (const [axleTag, zPos, trackX, canSteer] of [
        ['f', L.frontGearZ, L.frontTrackX, true],
        ['r', L.rearGearZ, L.rearTrackX, false]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const strutTop = [sgn * L.sponsonX, L.bellyY + 0.16 * S, zPos];
            const yokePos = [sgn * trackX, L.rWheel + 0.08 * S, zPos];
            makeStrutBetween(`oleo_strut_${axleTag}${side}`, strutTop, yokePos, [0.055 * S, 0.042 * S], matChrome, { embed: 0.03 * S, parent: fuselagePivot });
            makeStrutBetween(`drag_brace_${axleTag}${side}`, [sgn * (L.sponsonX - 0.10 * S), L.bellyY + 0.12 * S, zPos + (canSteer ? -0.34 * S : 0.34 * S)], yokePos, 0.028 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
            makeStrutBetween(`axle_stub_${axleTag}${side}`, [sgn * (trackX - 0.12 * S), L.rWheel, zPos], [sgn * (trackX + 0.04 * S), L.rWheel, zPos], 0.032 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });
            const yoke = makeMesh(`gear_yoke_${axleTag}${side}`, makeRoundedBox(0.10 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
            yoke.position.set(sgn * (trackX - 0.08 * S), L.rWheel + 0.05 * S, zPos);
            fuselagePivot.add(yoke);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, fuselagePivot, [sgn * trackX, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : fuselagePivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * trackX, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matBrass });
        }
    }

    const flirGeo = makeLatheProfile([
        [0, -L.rFlir], [L.rFlir * 0.85, -L.rFlir * 0.6], [L.rFlir, 0],
        [L.rFlir * 0.85, L.rFlir * 0.6], [0, L.rFlir]
    ], 12);
    const flirTurret = makeMesh('chin_flir_sensor_ball', flirGeo, matTrim);
    flirTurret.position.set(0.28 * S, L.bellyY + 0.06 * S, L.halfL * 0.72);
    const flirLens = makeMesh('chin_flir_lens', makeRoundedBox(0.10 * S, 0.09 * S, 0.05 * S, 0.02 * S, 1, 2.5), matGlass, false);
    flirLens.position.set(0.28 * S, L.bellyY + 0.06 * S, L.halfL * 0.72 + L.rFlir - 0.01 * S);
    makeStrutBetween('flir_neck_mount', [0.28 * S, L.bellyY + 0.24 * S, L.halfL * 0.72], [0.28 * S, L.bellyY + 0.08 * S, L.halfL * 0.72], 0.05 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });
    fuselagePivot.add(flirTurret, flirLens);
    flirGeo.dispose();

    const bladeAntPts = [[-0.08 * S, 0], [0.10 * S, 0], [0.02 * S, 0.34 * S], [-0.06 * S, 0.34 * S]];
    const bladeAntGeo = makeBeveledExtrude(bladeAntPts, 0.024 * S, 0.006 * S, { axis: 'x' });
    const vhfAnt = makeMesh('vhf_blade_antenna', bladeAntGeo, matTrim);
    vhfAnt.position.set(0.22 * S, L.roofY + 0.12 * S, 0.34 * S);
    const beaconGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.05 * S], [L.rBeacon * 0.65, 0.09 * S], [0, 0.10 * S]], 10);
    const dorsalBeacon = makeMesh('dorsal_anticollision_beacon', beaconGeo, matNavRed, false);
    dorsalBeacon.position.set(-0.18 * S, L.roofY + 0.15 * S, -0.58 * S);
    const crewDoorFrame = makeMesh('starboard_crew_door_frame', makeRecessedPanel(0.06 * S, 0.78 * S, 0.56 * S, 0.05 * S, 0.03 * S, 0.008 * S, { upAxis: '-x' }), matSec);
    crewDoorFrame.position.set(-L.fusHalfW + 0.005 * S, L.cabinFloorY + 0.54 * S, L.halfL * 0.34);
    const boardStep = makeMesh('crew_boarding_step', makeRoundedBox(0.18 * S, 0.04 * S, 0.44 * S, 0.01 * S, 1, 2.5), matMetal);
    boardStep.position.set(-L.fusHalfW - 0.10 * S, L.bellyY + 0.04 * S, L.halfL * 0.34);
    fuselagePivot.add(vhfAnt, dorsalBeacon, crewDoorFrame, boardStep);
    bladeAntGeo.dispose();
    beaconGeo.dispose();

    if (L.hasCargoPod) {
        const bellyPod = markNamedPart(makeMesh('conformal_belly_cargo_pod', bakeConvexEdgeHighlight(makeRoundedBox(1.04 * S, 0.34 * S, 2.04 * S, 0.06 * S, 2, 2.4)), matCrate));
        bellyPod.position.set(0, 0.38 * S, -0.04 * S);
        fuselagePivot.add(bellyPod);
        for (const bz of [-0.66 * S, 0.58 * S]) {
            const strap = makeMesh(`belly_pod_strap_${bz > 0 ? 'f' : 'r'}`, makeRoundedBox(1.08 * S, 0.38 * S, 0.10 * S, 0.015 * S, 1, 2.5), matTrim);
            strap.position.set(0, 0.40 * S, bz);
            fuselagePivot.add(strap);
        }

        const hoistBoom = makeStrutBetween('rescue_hoist_boom',
            [-L.fusHalfW + 0.04 * S, L.roofY - 0.18 * S, L.halfL * 0.34],
            [-L.fusHalfW - 0.36 * S, L.roofY - 0.12 * S, L.halfL * 0.34],
            0.038 * S, matMetal, { embed: 0.03 * S, parent: fuselagePivot }
        );
        const drumGeo = makeLatheProfile([[0, -0.10 * S], [L.rDrum, -0.10 * S], [L.rDrum, 0.10 * S], [0, 0.10 * S]], 12);
        drumGeo.rotateX(Math.PI * 0.5);
        const hoistDrum = makeMesh('rescue_hoist_drum', drumGeo, matStripe);
        hoistDrum.position.set(-L.fusHalfW - 0.34 * S, L.roofY - 0.22 * S, L.halfL * 0.34);
        const hookGeo = makeLatheProfile([[0, 0], [0.045 * S, 0.03 * S], [0.03 * S, 0.11 * S], [0, 0.12 * S]], 8);
        const hoistHook = makeMesh('rescue_hoist_hook', hookGeo, matBrass);
        hoistHook.position.set(-L.fusHalfW - 0.34 * S, L.roofY - 0.42 * S, L.halfL * 0.34);
        fuselagePivot.add(hoistBoom, hoistDrum, hoistHook);
        drumGeo.dispose();
        hookGeo.dispose();

        for (const sgn of [-1, 1]) {
            const utilCrate = makeMesh(`sponson_utility_crate_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.68 * S, 0.03 * S, 2, 2.5)), matCrate);
            utilCrate.position.set(sgn * L.sponsonX, L.bellyY + L.sponsonH + 0.13 * S, 0.54 * S);
            fuselagePivot.add(utilCrate);
        }
    }

    addSocket('driver_seat', fuselagePivot, [0.30 * S, L.cabinFloorY + 0.24 * S, L.halfL * 0.56], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.cabinFloorY + 0.08 * S, -0.20 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('thruster_fx_1', fuselagePivot, [L.engineX, L.engineY, L.engineZ - 0.96 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-L.engineX, L.engineY, L.engineZ - 0.96 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_chopper_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, (L.bellyY + L.roofY) * 0.5, 0],
        halfExtents: [L.sponsonX + L.sponsonW * 0.5, (L.roofY - L.bellyY) * 0.5 + 0.28 * S, L.halfL],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_rotor_front_disc', type: 'box', parentNode: fuselagePivot,
        center: [0, L.frontHubY + 0.04 * S, L.frontRotorZ],
        halfExtents: [L.rRotor, 0.14 * S, L.rRotor],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_rotor_rear_disc', type: 'box', parentNode: fuselagePivot,
        center: [0, L.rearHubY + 0.04 * S, L.rearRotorZ],
        halfExtents: [L.rRotor, 0.14 * S, L.rRotor],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontGearZ - L.rearGearZ).toFixed(4)),
            wingSpan: Number((L.rRotor * 2).toFixed(4))
        }
    });
}