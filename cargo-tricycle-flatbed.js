// Asset: cargo_tricycle_flatbed | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'cargo_tricycle_flatbed',
    name: 'Cargo Tricycle Flatbed',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_transport', 'openable_tailgate'],
    sceneTags: ['vehicle', 'tricycle', 'cargo', 'flatbed', 'utility', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'civic_cobalt', 'olive_utility'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.84, step: 0.14 },
        cargoRig: { type: 'select', group: 'structure', default: 'slatted_rails', options: ['flatbed_bare', 'slatted_rails', 'canopy_rack'] },
        tailgateOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Slatted Hauler', values: { colorway: 'industrial_amber', accentColor: '', bedLength: 1.56, cargoRig: 'slatted_rails', tailgateOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Flatbed', values: { colorway: 'civic_cobalt', accentColor: '', bedLength: 1.28, cargoRig: 'flatbed_bare', tailgateOpen: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Canopy Open', values: { colorway: 'olive_utility', accentColor: '', bedLength: 1.84, cargoRig: 'canopy_rack', tailgateOpen: 0.75, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Delivery Patrol', values: { colorway: 'civic_cobalt', accentColor: '#FF9E2C', bedLength: 1.56, cargoRig: 'canopy_rack', tailgateOpen: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long Utility Flatbed', values: { colorway: 'olive_utility', accentColor: '#00E5FF', bedLength: 1.70, cargoRig: 'flatbed_bare', tailgateOpen: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_cargo_crate_stack', 'street_market_awning_stall', 'utility_hand_truck_dolly', 'charging_depot_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'civic_cobalt', 'olive_utility'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.28, 1.84, 1.56);
    const cargoRig = pick(options.cargoRig, ['flatbed_bare', 'slatted_rails', 'canopy_rack'], 'slatted_rails');
    const tailgateOpen = clamp(options.tailgateOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, cargoRig, tailgateOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_amber: { body: '#D98A2B', trim: '#2A3038', wood: '#9C6B3F', seat: '#4A3222', rim: '#B8C4D0', caliper: '#C93B4B', light: '#FFF1C2', beacon: '#FF9E2C', stripe: '#252A32', code: 'TRK-408' },
        civic_cobalt: { body: '#2F6FD6', trim: '#232830', wood: '#A47549', seat: '#353A42', rim: '#C8D2DC', caliper: '#FF9E2C', light: '#E6F9FF', beacon: '#00E5FF', stripe: '#EEF5FB', code: 'MUNI-19' },
        olive_utility: { body: '#4E6B47', trim: '#262B26', wood: '#875B34', seat: '#4D3624', rim: '#8E969E', caliper: '#D4A24C', light: '#FFF4D2', beacon: '#FF9E2C', stripe: '#D4A24C', code: 'LOG-772' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const hasRails = cargoRig === 'slatted_rails' || cargoRig === 'canopy_rack';
    const hasCanopy = cargoRig === 'canopy_rack';

    const L = strictLayout({
        S,
        bedLen: bedLength * S,
        bedW: 1.32 * S,
        bedFrontZ: 0.14 * S,
        bedRearZ: (0.14 - bedLength) * S,
        bedFloorY: 0.62 * S,
        rWheel: 0.31 * S,
        tireWFront: 0.16 * S,
        tireWRear: 0.21 * S,
        rearTrackHalfW: 0.61 * S,
        rearAxleZ: (0.14 - bedLength * 0.62) * S,
        frontAxleZ: 1.26 * S,
        deckY: 0.34 * S,
        seatY: 0.78 * S,
        seatZ: 0.48 * S,
        cowlZ: 1.02 * S,
        handlebarY: 1.06 * S,
        railTopY: 1.00 * S,
        canopyY: 1.80 * S,
        hasRails,
        hasCanopy,
        smooth: roleProfile.smoothness || 2.4
    });

    const matBody = makeMat('mat_trike_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.18, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_trike_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.76, microKind: 'metal'
    });
    const matWood = makeMat('mat_trike_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_trike_wood_dark', 'wood_natural', {
        color: '#6E4726', roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matSeat = makeMat('mat_trike_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matRubber = makeMat('mat_trike_rubber', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_trike_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trike_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trike_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trike_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_trike_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_trike_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_trike_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlamp = makeMat('mat_trike_headlamp', 'emissive_core', {
        color: pal.light, roughness: 0.12, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.25, nightEmissive: pal.light, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_trike_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.5 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32, nightEmissive: beaconHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_trike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDialDecal = makeCanvasDecal('mat_trike_speedo', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.strokeStyle = '#C8D2DC';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.78) + (i / 10) * (Math.PI * 1.44);
            ctx.strokeStyle = i >= 8 ? '#FF4B4B' : '#EEF5FB';
            ctx.lineWidth = i % 2 === 0 ? w * 0.024 : w * 0.012;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.90, cy + Math.sin(ang) * r * 0.90);
            ctx.stroke();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('KM/H', cx, cy + r * 0.48, w * 0.55);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.45, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.18,
        dayEmissive: '#334455', dayEmissiveIntensity: 0.1,
        nightEmissive: '#7CE8FF', nightEmissiveIntensity: 0.75
    });

    const matPlateDecal = makeCanvasDecal('mat_trike_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F4F7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = h * 0.09;
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = '#252A34';
        ctx.fillRect(w * 0.04, h * 0.08, w * 0.92, h * 0.22);
        ctx.fillStyle = '#FFBE0B';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('CARGO UTILITY', w * 0.5, h * 0.24, w * 0.84);
        ctx.fillStyle = '#191D24';
        ctx.font = `bold ${Math.round(h * 0.44)}px monospace`;
        ctx.fillText(pal.code, w * 0.5, h * 0.76, w * 0.84);
    }, { width: 512, height: 256, transparent: false, roughness: 0.36 });

    const matLiveryDecal = makeCanvasDecal('mat_trike_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.18, w, h * 0.64);
        ctx.fillStyle = '#FFBE0B';
        for (let i = 0; i < 4; i++) {
            const x0 = w * 0.04 + i * w * 0.06;
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.82);
            ctx.lineTo(x0 + w * 0.032, h * 0.82);
            ctx.lineTo(x0 + w * 0.062, h * 0.18);
            ctx.lineTo(x0 + w * 0.030, h * 0.18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.36)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(`LOAD 650KG  ${pal.code}`, w * 0.32, h * 0.63, w * 0.64);
    }, { width: 512, height: 128, roughness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_trike_body) matByName.mat_trike_body.color.set(p.body);
        if (matByName.mat_trike_frame) matByName.mat_trike_frame.color.set(p.trim);
        if (matByName.mat_trike_wood) matByName.mat_trike_wood.color.set(p.wood);
        if (matByName.mat_trike_seat) matByName.mat_trike_seat.color.set(p.seat);
        if (matByName.mat_trike_rim) matByName.mat_trike_rim.color.set(p.rim);
        if (matByName.mat_trike_caliper) matByName.mat_trike_caliper.color.set(p.caliper);
        if (matByName.mat_trike_headlamp) {
            matByName.mat_trike_headlamp.color.set(p.light);
            setDayEmissive(matByName.mat_trike_headlamp, p.light, 0.25);
            setNightEmissive(matByName.mat_trike_headlamp, p.light, 1.55);
        }
        if (matByName.mat_trike_beacon) {
            matByName.mat_trike_beacon.color.set(bx);
            setDayEmissive(matByName.mat_trike_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_trike_beacon, bx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    // ---- 1. Steel Ladder Frame & Gooseneck Backbone ----
    const frameRailLen = L.bedLen + 0.72 * S;
    const frameCenterZ = (L.bedRearZ + L.cowlZ - 0.14 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_frame_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, frameRailLen, 0.012 * S, 2, L.smooth)), matFrame);
        rail.position.set(sgn * 0.32 * S, L.bedFloorY - 0.11 * S, frameCenterZ);
        chassisPivot.add(rail);
    }

    const crossZs = [L.bedRearZ + 0.09 * S, L.rearAxleZ, L.bedFrontZ - 0.06 * S, L.seatZ + 0.12 * S, L.cowlZ - 0.14 * S];
    for (let i = 0; i < crossZs.length; i++) {
        const xm = makeMesh(`chassis_crossmember_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.068 * S, 0.068 * S, 0.010 * S, 2, L.smooth)), matFrame);
        xm.position.set(0, L.bedFloorY - 0.115 * S, crossZs[i]);
        chassisPivot.add(xm);
    }

    const backbonePts = [
        [0, L.bedFloorY - 0.11 * S, L.bedFrontZ],
        [0, L.deckY + 0.02 * S, L.seatZ + 0.22 * S],
        [0, L.deckY + 0.14 * S, L.cowlZ],
        [0, 0.80 * S, L.frontAxleZ - 0.01 * S]
    ];
    const backboneGeo = makeTaperedTube(backbonePts, [0.052 * S, 0.048 * S, 0.046 * S, 0.044 * S], 14, 10);
    chassisPivot.add(markNamedPart(makeMesh('chassis_gooseneck_tube', backboneGeo, matFrame)));
    backboneGeo.dispose();

    const headTubeGeo = makeLatheProfile([[0, -0.11 * S], [0.056 * S, -0.11 * S], [0.062 * S, -0.09 * S], [0.062 * S, 0.09 * S], [0.056 * S, 0.11 * S], [0, 0.11 * S]], 12);
    const headTube = makeMesh('steering_head_collar', headTubeGeo, matFrame);
    headTube.position.set(0, 0.80 * S, L.frontAxleZ);
    chassisPivot.add(headTube);
    headTubeGeo.dispose();

    // ---- 2. Flatbed Cargo Deck, Perimeter Frame & Wood Planks ----
    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedApronH = 0.115 * S;
    const bedSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, bedApronH, L.bedLen, 0.012 * S, 2, L.smooth));
    const bedApronL = markNamedPart(makeMesh('bed_apron_l', bedSideGeo, matBody));
    bedApronL.position.set(L.bedW * 0.5 - 0.029 * S, L.bedFloorY - 0.025 * S, bedCenterZ);
    const bedApronR = markNamedPart(makeMesh('bed_apron_r', bedSideGeo, matBody));
    bedApronR.position.set(-L.bedW * 0.5 + 0.029 * S, L.bedFloorY - 0.025 * S, bedCenterZ);
    chassisPivot.add(bedApronL, bedApronR);
    bedSideGeo.dispose();

    mountSurfaceDecal('livery_side_l', bedApronL, matLiveryDecal, [L.bedLen * 0.62, bedApronH * 0.72], { face: '+x', surfaceOffset: 0.0045 });
    mountSurfaceDecal('livery_side_r', bedApronR, matLiveryDecal, [L.bedLen * 0.62, bedApronH * 0.72], { face: '-x', surfaceOffset: 0.0045 });

    const bedFrontBeam = makeMesh('bed_front_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.11 * S, bedApronH - 0.012 * S, 0.064 * S, 0.010 * S, 2, L.smooth)), matBody);
    bedFrontBeam.position.set(0, L.bedFloorY - 0.025 * S, L.bedFrontZ - 0.032 * S);
    const bedRearSill = makeMesh('bed_rear_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.11 * S, bedApronH - 0.012 * S, 0.064 * S, 0.010 * S, 2, L.smooth)), matFrame);
    bedRearSill.position.set(0, L.bedFloorY - 0.025 * S, L.bedRearZ + 0.032 * S);
    chassisPivot.add(bedFrontBeam, bedRearSill);

    const subFloor = makeMesh('bed_steel_subfloor', makeRoundedBox(L.bedW - 0.10 * S, 0.032 * S, L.bedLen - 0.08 * S, 0.006 * S, 1, 2.2), matFrame);
    subFloor.position.set(0, L.bedFloorY - 0.036 * S, bedCenterZ);
    chassisPivot.add(subFloor);

    const plankCount = 7;
    const innerBedW = L.bedW - 0.14 * S;
    const plankStep = innerBedW / plankCount;
    const plankW = plankStep - 0.012 * S;
    for (let i = 0; i < plankCount; i++) {
        const px = -innerBedW * 0.5 + (i + 0.5) * plankStep;
        const plankMat = i % 2 === 0 ? matWood : matWoodDark;
        const plank = makeMesh(`bed_wood_plank_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(plankW, 0.028 * S, L.bedLen - 0.10 * S, 0.006 * S, 1, 2.2)), plankMat);
        plank.position.set(px, L.bedFloorY + 0.014 * S, bedCenterZ);
        plank.rotation.z = (rand() - 0.5) * 0.012;
        chassisPivot.add(plank);
    }

    // Tie-down D-rings along both bed rails
    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 3; i++) {
            const rz = L.bedRearZ + L.bedLen * (0.18 + i * 0.32);
            const ring = makeMesh(`tie_down_ring_${tag}_${i}`, ringGeo, matBrass);
            ring.position.set(sgn * (L.bedW * 0.5 + 0.012 * S), L.bedFloorY - 0.035 * S, rz);
            ring.rotation.y = Math.PI * 0.5;
            chassisPivot.add(ring);
        }
    }
    ringGeo.dispose();

    // ---- 3. Front Headache Rack (Always Present Behind Rider) ----
    const rackTopY = L.hasCanopy ? L.canopyY : L.bedFloorY + 0.72 * S;
    const rackArchPts = [
        [-L.bedW * 0.45, L.bedFloorY, L.bedFrontZ - 0.04 * S],
        [-L.bedW * 0.45, rackTopY - 0.08 * S, L.bedFrontZ - 0.04 * S],
        [-L.bedW * 0.36, rackTopY, L.bedFrontZ - 0.04 * S],
        [L.bedW * 0.36, rackTopY, L.bedFrontZ - 0.04 * S],
        [L.bedW * 0.45, rackTopY - 0.08 * S, L.bedFrontZ - 0.04 * S],
        [L.bedW * 0.45, L.bedFloorY, L.bedFrontZ - 0.04 * S]
    ];
    const rackGeo = makeTaperedTube(rackArchPts, 0.026 * S, 18, 8);
    chassisPivot.add(markNamedPart(makeMesh('headache_rack_arch', rackGeo, matFrame)));
    rackGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const gy = L.bedFloorY + (0.20 + i * 0.18) * S;
        makeStrutBetween(`headache_bar_${i}`, [-L.bedW * 0.44, gy, L.bedFrontZ - 0.04 * S], [L.bedW * 0.44, gy, L.bedFrontZ - 0.04 * S], 0.012 * S, matFrame, { parent: chassisPivot });
    }

    // ---- 4. Optional Slatted Side Rails & Weather Canopy ----
    if (L.hasRails) {
        const railH = L.railTopY - L.bedFloorY;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, railH, 0.038 * S, 0.007 * S, 1, 2.2));
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, L.bedLen - 0.08 * S, 0.005 * S, 1, 2.2));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postX = sgn * (L.bedW * 0.5 - 0.032 * S);
            for (let p = 0; p < 3; p++) {
                const pz = L.bedRearZ + 0.06 * S + p * ((L.bedLen - 0.12 * S) * 0.5);
                const post = makeMesh(`side_stake_${tag}_${p}`, postGeo, matFrame);
                post.position.set(postX, L.bedFloorY + railH * 0.5 - 0.015 * S, pz);
                chassisPivot.add(post);
            }
            for (let s = 0; s < 2; s++) {
                const slat = makeMesh(`side_slat_${tag}_${s}`, slatGeo, s === 0 ? matWood : matWoodDark);
                slat.position.set(sgn * (L.bedW * 0.5 - 0.056 * S), L.bedFloorY + (0.14 + s * 0.16) * S, bedCenterZ);
                chassisPivot.add(slat);
            }
        }
        postGeo.dispose();
        slatGeo.dispose();
    }

    if (L.hasCanopy) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postPts = [
                [sgn * 0.36 * S, L.deckY + 0.38 * S, L.cowlZ - 0.06 * S],
                [sgn * 0.42 * S, 1.38 * S, L.cowlZ - 0.14 * S],
                [sgn * 0.44 * S, L.canopyY, L.seatZ + 0.30 * S],
                [sgn * 0.45 * S, L.canopyY, L.bedFrontZ - 0.04 * S]
            ];
            const cpGeo = makeTaperedTube(postPts, 0.022 * S, 14, 8);
            chassisPivot.add(makeMesh(`canopy_frame_${tag}`, cpGeo, matFrame));
            cpGeo.dispose();
        }
        const canopyRoofLen = (L.seatZ + 0.34 * S) - (L.bedFrontZ - 0.10 * S);
        const canopyRoofZ = (L.seatZ + 0.34 * S + L.bedFrontZ - 0.10 * S) * 0.5;
        const roofPanel = markNamedPart(makeMesh('canopy_roof_panel', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.052 * S, canopyRoofLen, 0.016 * S, 2, L.smooth)), matBody));
        roofPanel.position.set(0, L.canopyY + 0.026 * S, canopyRoofZ);
        chassisPivot.add(roofPanel);

        const visorGlass = makeMesh('canopy_windshield', makeCurvedPatch(0.84 * S, 0.54 * S, 0.016 * S, 0.18, 0.05, { segX: 10, segY: 6 }), matGlass, false);
        visorGlass.position.set(0, 1.44 * S, L.cowlZ - 0.18 * S);
        visorGlass.rotation.x = -0.22;
        chassisPivot.add(visorGlass);

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.032 * S], [0, 0.032 * S]], 12);
        const beaconDomeGeo = makeLatheProfile([[0, 0.03 * S], [0.054 * S, 0.03 * S], [0.050 * S, 0.092 * S], [0.028 * S, 0.115 * S], [0, 0.12 * S]], 12);
        const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(0, L.canopyY + 0.046 * S, canopyRoofZ + 0.12 * S);
        const beaconDome = makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false);
        beaconDome.position.set(0, L.canopyY + 0.046 * S, canopyRoofZ + 0.12 * S);
        chassisPivot.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();
        beaconDomeGeo.dispose();
    }

    // ---- 5. Articulated Rear Tailgate (Zeroed Pivot + Offset Sink) ----
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY, L.bedRearZ + 0.015 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: tailgateOpen
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-tailgateOpen * Math.PI * 0.52, 0, 0] });
    const gateH = L.hasRails ? (L.railTopY - L.bedFloorY) : 0.22 * S;
    const gateFrame = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.10 * S, gateH, 0.044 * S, 0.010 * S, 2, L.smooth)), matBody);
    gateFrame.position.set(0, gateH * 0.5, 0);
    tailgateHost.add(gateFrame);

    if (L.hasRails) {
        const gateSlat = makeMesh('tailgate_wood_insert', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.22 * S, gateH * 0.62, 0.056 * S, 0.008 * S, 1, 2.2)), matWood);
        gateSlat.position.set(0, gateH * 0.5, 0);
        tailgateHost.add(gateSlat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hinge = makeMesh(`tailgate_hinge_${tag}`, makeRoundedBox(0.046 * S, 0.048 * S, 0.064 * S, 0.008 * S, 1, 2.2), matChrome);
        hinge.position.set(sgn * (L.bedW * 0.36), 0.015 * S, 0);
        const latch = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.036 * S, 0.062 * S, 0.066 * S, 0.006 * S, 1, 2.2), matBrass);
        latch.position.set(sgn * (L.bedW * 0.44), gateH - 0.045 * S, 0);
        tailgateHost.add(hinge, latch);
    }

    // ---- 6. Rear Bumper, Taillights, License Plate & Under-Bed Mechanics ----
    const rearBumper = makeMesh('rear_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.088 * S, 0.078 * S, 0.016 * S, 2, L.smooth)), matFrame);
    rearBumper.position.set(0, L.bedFloorY - 0.14 * S, L.bedRearZ - 0.025 * S);
    chassisPivot.add(rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlPod = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.20 * S, 0.082 * S, 0.058 * S, 0.014 * S, 0.024 * S, 0.005 * S), matFrame);
        tlPod.rotation.y = Math.PI;
        tlPod.position.set(sgn * (L.bedW * 0.36), L.bedFloorY - 0.14 * S, L.bedRearZ - 0.055 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.155 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.4), matTailLight, false);
        tlLens.position.set(sgn * (L.bedW * 0.36), L.bedFloorY - 0.14 * S, L.bedRearZ - 0.072 * S);
        chassisPivot.add(tlPod, tlLens);
    }

    const plateBoard = makeMesh('rear_license_plate', makeRoundedBox(0.26 * S, 0.13 * S, 0.018 * S, 0.004 * S, 1, 2.2), matFrame);
    plateBoard.position.set(0, L.bedFloorY - 0.155 * S, L.bedRearZ - 0.068 * S);
    chassisPivot.add(plateBoard);
    mountSurfaceDecal('rear_plate_decal', plateBoard, matPlateDecal, [0.24 * S, 0.115 * S], { face: '-z', surfaceOffset: 0.0045 });

    // Rear axle, differential pumpkin, leaf springs, and rear mudguards
    makeStrutBetween('axle_shaft_r', [-L.rearTrackHalfW, L.rWheel, L.rearAxleZ], [L.rearTrackHalfW, L.rWheel, L.rearAxleZ], 0.036 * S, matFrame, { parent: chassisPivot });
    const diffGeo = makeLatheProfile([[0, -0.095 * S], [0.082 * S, -0.08 * S], [0.105 * S, 0], [0.082 * S, 0.08 * S], [0, 0.095 * S]], 12);
    diffGeo.rotateZ(Math.PI * 0.5);
    const diffHousing = makeMesh('rear_differential_housing', diffGeo, matFrame);
    diffHousing.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(diffHousing);
    diffGeo.dispose();

    const rearFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.048 * S, 0.036 * S, 6, 14, Math.PI);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leafPts = [
            [sgn * 0.32 * S, L.bedFloorY - 0.13 * S, L.rearAxleZ - 0.34 * S],
            [sgn * 0.32 * S, L.rWheel + 0.025 * S, L.rearAxleZ],
            [sgn * 0.32 * S, L.bedFloorY - 0.13 * S, L.rearAxleZ + 0.34 * S]
        ];
        const leafGeo = makeTaperedTube(leafPts, 0.022 * S, 10, 6, { profile: 'strap', aspect: 0.55 });
        chassisPivot.add(makeMesh(`leaf_spring_${tag}`, leafGeo, matFrame));
        leafGeo.dispose();

        const rFender = makeMesh(`rear_mudguard_${tag}`, rearFenderGeo, matBody);
        rFender.position.set(sgn * (L.rearTrackHalfW + 0.01 * S), L.rWheel, L.rearAxleZ);
        rFender.scale.set(2.4, 1.0, 1.0);
        chassisPivot.add(rFender);
    }
    rearFenderGeo.dispose();

    // Hero Asymmetry: Left-side under-bed steel tool chest + Right-side exhaust muffler
    const toolChest = markNamedPart(makeMesh('underbed_tool_chest_l', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.40 * S, 0.018 * S, 2, L.smooth)), matBody));
    toolChest.position.set(L.bedW * 0.5 - 0.16 * S, L.bedFloorY - 0.21 * S, L.bedFrontZ - 0.32 * S);
    const chestClasp = makeMesh('tool_chest_clasp', makeRoundedBox(0.024 * S, 0.056 * S, 0.068 * S, 0.005 * S, 1, 2.2), matBrass);
    chestClasp.position.set(L.bedW * 0.5 - 0.036 * S, L.bedFloorY - 0.19 * S, L.bedFrontZ - 0.32 * S);
    chassisPivot.add(toolChest, chestClasp);

    const mufflerGeo = makeLatheProfile([[0, 0], [0.054 * S, 0.015 * S], [0.058 * S, 0.36 * S], [0.028 * S, 0.39 * S], [0.028 * S, 0.46 * S], [0, 0.46 * S]], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matChrome));
    muffler.position.set(-0.36 * S, L.rWheel + 0.06 * S, L.bedFrontZ - 0.08 * S);
    chassisPivot.add(muffler);
    mufflerGeo.dispose();

    // ---- 7. Rider Cockpit, Engine Cowling, Saddle & Front Fairing ----
    const floorDeck = makeMesh('rider_step_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.056 * S, 0.86 * S, 0.016 * S, 2, L.smooth)), matFrame);
    floorDeck.position.set(0, L.deckY, L.seatZ + 0.14 * S);
    const floorMat = makeMesh('rider_rubber_mat', makeRoundedBox(0.64 * S, 0.018 * S, 0.72 * S, 0.006 * S, 1, 2.2), matRubber);
    floorMat.position.set(0, L.deckY + 0.032 * S, L.seatZ + 0.14 * S);
    chassisPivot.add(floorDeck, floorMat);

    const engineBox = makeMesh('engine_housing_block', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.48 * S, 0.032 * S, 2, L.smooth)), matBody);
    engineBox.position.set(0, L.deckY + 0.17 * S, L.seatZ);
    const seatBase = markNamedPart(makeMesh('rider_saddle_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.11 * S, 0.46 * S, 0.044 * S, 3, 2.5)), matSeat));
    seatBase.position.set(0, L.seatY - 0.04 * S, L.seatZ - 0.02 * S);
    const seatBack = makeMesh('rider_saddle_backrest', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.095 * S, 0.032 * S, 2, 2.4)), matSeat);
    seatBack.position.set(0, L.seatY + 0.13 * S, L.seatZ - 0.22 * S);
    seatBack.rotation.x = -0.14;
    chassisPivot.add(engineBox, seatBase, seatBack);

    const brakePedal = makeMesh('foot_brake_pedal', makeRoundedBox(0.08 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.2), matChrome);
    brakePedal.position.set(-0.22 * S, L.deckY + 0.09 * S, L.cowlZ - 0.20 * S);
    brakePedal.rotation.x = 0.42;
    makeStrutBetween('brake_pedal_arm', [-0.22 * S, L.deckY + 0.02 * S, L.cowlZ - 0.14 * S], [-0.22 * S, L.deckY + 0.09 * S, L.cowlZ - 0.20 * S], 0.012 * S, matFrame, { parent: chassisPivot });
    chassisPivot.add(brakePedal);

    // Front leg-shield cowling + recessed grille + front tubular bumper
    const frontCowl = markNamedPart(makeMesh('front_leg_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.56 * S, 0.22 * S, 0.055 * S, 3, L.smooth, 0.88)), matBody));
    frontCowl.position.set(0, L.deckY + 0.30 * S, L.cowlZ);
    const cowlGrille = makeMesh('front_cowl_grille', makeRecessedPanel(0.44 * S, 0.22 * S, 0.06 * S, 0.022 * S, 0.028 * S, 0.008 * S), matFrame);
    cowlGrille.position.set(0, L.deckY + 0.26 * S, L.cowlZ + 0.095 * S);
    chassisPivot.add(frontCowl, cowlGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const turnSignal = makeMesh(`front_turn_signal_${tag}`, makeRoundedBox(0.095 * S, 0.052 * S, 0.045 * S, 0.012 * S, 1, 2.4), matBeacon, false);
        turnSignal.position.set(sgn * 0.29 * S, L.deckY + 0.46 * S, L.cowlZ + 0.095 * S);
        chassisPivot.add(turnSignal);
    }

    const bullBarPts = [
        [-0.36 * S, L.deckY + 0.04 * S, L.cowlZ + 0.02 * S],
        [-0.39 * S, L.deckY + 0.04 * S, L.cowlZ + 0.22 * S],
        [-0.26 * S, L.deckY + 0.14 * S, L.cowlZ + 0.26 * S],
        [0.26 * S, L.deckY + 0.14 * S, L.cowlZ + 0.26 * S],
        [0.39 * S, L.deckY + 0.04 * S, L.cowlZ + 0.22 * S],
        [0.36 * S, L.deckY + 0.04 * S, L.cowlZ + 0.02 * S]
    ];
    const bullBarGeo = makeTaperedTube(bullBarPts, 0.020 * S, 16, 8);
    chassisPivot.add(makeMesh('front_bull_bar', bullBarGeo, matFrame));
    bullBarGeo.dispose();

    // ---- 8. Coaxial Front Steering Fork, Handlebars, Headlamp & Single Front Wheel ----
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.rWheel, L.frontAxleZ], {
        role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    const forkCrownY = 0.80 * S - L.rWheel;
    const lowerCrownY = 0.46 * S - L.rWheel;
    const handleY = L.handlebarY - L.rWheel;
    const stemTube = makeMesh('steering_stem_shaft', makeRoundedBox(0.066 * S, 0.36 * S, 0.066 * S, 0.028 * S, 2, 2.2), matChrome);
    stemTube.position.set(0, forkCrownY + 0.12 * S, 0);
    const upperClamp = makeMesh('fork_upper_triple_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.044 * S, 0.095 * S, 0.014 * S, 2, L.smooth)), matFrame);
    upperClamp.position.set(0, forkCrownY + 0.10 * S, 0);
    const lowerClamp = makeMesh('fork_lower_triple_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.044 * S, 0.095 * S, 0.014 * S, 2, L.smooth)), matFrame);
    lowerClamp.position.set(0, lowerCrownY + 0.12 * S, 0);
    steerFPivot.add(stemTube, upperClamp, lowerClamp);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_upper_${tag}`, [sgn * 0.115 * S, forkCrownY + 0.10 * S, 0], [sgn * 0.115 * S, 0.12 * S, 0], 0.022 * S, matChrome, { parent: steerFPivot });
        makeStrutBetween(`front_fork_lower_${tag}`, [sgn * 0.115 * S, 0.18 * S, 0], [sgn * 0.115 * S, 0, 0], 0.028 * S, matFrame, { parent: steerFPivot });
    }
    makeStrutBetween('front_axle_pin', [-0.125 * S, 0, 0], [0.125 * S, 0, 0], 0.022 * S, matChrome, { parent: steerFPivot });

    const frontFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.042 * S, 0.032 * S, 6, 14, Math.PI * 0.78);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    const frontFender = makeMesh('front_mudguard', frontFenderGeo, matBody);
    frontFender.rotation.x = -Math.PI * 0.11;
    frontFender.scale.set(2.1, 1.0, 1.0);
    steerFPivot.add(frontFender);
    frontFenderGeo.dispose();

    // Swept handlebars, grips, dash speedometer, mirrors & round headlamp
    const barPts = [
        [-0.36 * S, handleY + 0.02 * S, -0.14 * S],
        [-0.22 * S, handleY + 0.03 * S, -0.04 * S],
        [0, handleY - 0.01 * S, 0],
        [0.22 * S, handleY + 0.03 * S, -0.04 * S],
        [0.36 * S, handleY + 0.02 * S, -0.14 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.016 * S, 16, 8);
    steerFPivot.add(markNamedPart(makeMesh('handlebar_tube', barGeo, matChrome)));
    barGeo.dispose();

    const gripGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.008 * S], [0.024 * S, 0.13 * S], [0, 0.138 * S]], 10);
    gripGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matRubber);
        grip.position.set(sgn * 0.35 * S, handleY + 0.02 * S, -0.13 * S);
        grip.rotation.y = sgn * -0.52;
        if (sgn < 0) grip.rotation.z = Math.PI;
        steerFPivot.add(grip);

        makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.24 * S, handleY + 0.03 * S, -0.05 * S], [sgn * 0.33 * S, handleY + 0.18 * S, -0.04 * S], 0.008 * S, matFrame, { parent: steerFPivot });
        const mirCap = makeMesh(`mirror_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.036 * S, 0.016 * S, 2, 2.4)), matFrame);
        mirCap.position.set(sgn * 0.34 * S, handleY + 0.19 * S, -0.04 * S);
        const mirGlass = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.095 * S, 0.052 * S, 0.012 * S, 0.008 * S, 1, 2.2), matGlass, false);
        mirGlass.position.set(sgn * 0.34 * S, handleY + 0.19 * S, -0.055 * S);
        steerFPivot.add(mirCap, mirGlass);
    }
    gripGeo.dispose();

    const dashPodGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.01 * S], [0.072 * S, 0.055 * S], [0.062 * S, 0.062 * S], [0, 0.062 * S]], 14);
    const dashPod = makeMesh('handlebar_speedo_pod', dashPodGeo, matFrame);
    dashPod.position.set(0, handleY + 0.02 * S, 0.01 * S);
    dashPod.rotation.x = -0.55;
    steerFPivot.add(dashPod);
    dashPodGeo.dispose();
    mountSurfaceDecal('speedo_dial_decal', dashPod, matDialDecal, [0.11 * S, 0.11 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const hlBodyGeo = makeLatheProfile([[0, -0.09 * S], [0.055 * S, -0.08 * S], [0.098 * S, -0.01 * S], [0.104 * S, 0.05 * S], [0, 0.05 * S]], 14);
    hlBodyGeo.rotateX(Math.PI * 0.5);
    const hlBody = makeMesh('front_headlamp_housing', hlBodyGeo, matChrome);
    hlBody.position.set(0, forkCrownY + 0.14 * S, 0.09 * S);
    const hlLensGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.082 * S, 0.022 * S], [0, 0.028 * S]], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('front_headlamp_lens', hlLensGeo, matHeadlamp, false);
    hlLens.position.set(0, forkCrownY + 0.14 * S, 0.135 * S);
    steerFPivot.add(hlBody, hlLens);
    hlBodyGeo.dispose();
    hlLensGeo.dispose();

    // ---- 9. Rolling Wheels (1 Front Steered + 2 Rear Driven) ----
    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, 0, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_f', wheelFPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireWFront, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.rearTrackHalfW, L.rWheel, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireWRear, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
        });
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.02 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorY + 0.03 * S, bedCenterZ + L.bedLen * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.bedFloorY + 0.03 * S, bedCenterZ - L.bedLen * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_trike_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_trike_front_fork', type: 'box', parentNode: steerFPivot,
        center: [0, 0.36 * S, 0], halfExtents: [0.36 * S, 0.44 * S, 0.32 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}