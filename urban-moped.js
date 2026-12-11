// Asset: urban_moped | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Single-root chassis_pivot -> steer_front_pivot -> wheel_front_pivot, wheel_rear_pivot, kickstand_pivot, topcase_lid_pivot

export const meta = {
    id: 'urban_moped',
    name: 'Urban Moped',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_storage'],
    sceneTags: ['vehicle', 'moped', 'scooter', 'urban', 'commuter', 'retro_modern', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'mint_retro',
            options: ['mint_retro', 'coral_vespa', 'midnight_courier']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        wheelbase: {
            type: 'number',
            group: 'proportion',
            default: 1.28,
            min: 1.16,
            max: 1.42,
            step: 0.065
        },
        cargoKit: {
            type: 'select',
            group: 'structure',
            default: 'full_courier',
            options: ['full_courier', 'commuter_screen', 'rear_case', 'bare_cafe']
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Mint Full Courier',
            values: {
                colorway: 'mint_retro',
                accentColor: '',
                wheelbase: 1.28,
                cargoKit: 'full_courier',
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Coral Cafe',
            values: {
                colorway: 'coral_vespa',
                accentColor: '',
                wheelbase: 1.16,
                cargoKit: 'bare_cafe',
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Courier Open',
            values: {
                colorway: 'coral_vespa',
                accentColor: '',
                wheelbase: 1.42,
                cargoKit: 'full_courier',
                openAmount: 0.8,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Commuter',
            values: {
                colorway: 'midnight_courier',
                accentColor: '#00E5FF',
                wheelbase: 1.28,
                cargoKit: 'commuter_screen',
                openAmount: 0.0,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Rear Case Delivery',
            values: {
                colorway: 'mint_retro',
                accentColor: '#FF9E2C',
                wheelbase: 1.35,
                cargoKit: 'rear_case',
                openAmount: 0.6,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['delivery_courier_rider', 'urban_charging_dock', 'city_asphalt_crosswalk', 'street_food_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_retro', 'coral_vespa', 'midnight_courier'], 'mint_retro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbase = clamp(options.wheelbase, 1.16, 1.42, 1.28);
    const cargoKit = pick(options.cargoKit, ['full_courier', 'commuter_screen', 'rear_case', 'bare_cafe'], 'full_courier');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase, cargoKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mint_retro: {
            body: '#67BFA6',
            secondary: '#FFF6E5',
            seat: '#7A4A2B',
            trim: '#2B3038',
            rim: '#C8D2DC',
            caliper: '#E04848',
            light: '#FFF2C8',
            badge: '#2F6FD6'
        },
        coral_vespa: {
            body: '#D94E4E',
            secondary: '#F5EDE0',
            seat: '#4E3426',
            trim: '#262A32',
            rim: '#D4A24C',
            caliper: '#FFBE0B',
            light: '#FFE9B8',
            badge: '#D4A24C'
        },
        midnight_courier: {
            body: '#2C3A4E',
            secondary: '#455468',
            seat: '#252930',
            trim: '#1C2026',
            rim: '#9AA6B4',
            caliper: '#00E5FF',
            light: '#00E5FF',
            badge: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_retro;
    const lightHex = resolveHex(accentColor, pal.light);
    const badgeHex = resolveHex(accentColor, pal.badge);

    const hasDeliveryBox = cargoKit === 'full_courier' || cargoKit === 'rear_case';
    const hasWindscreen = cargoKit === 'full_courier' || cargoKit === 'commuter_screen';

    const L = strictLayout({
        S,
        wheelbase: wheelbase * S,
        frontAxleZ: wheelbase * 0.5 * S,
        rearAxleZ: -wheelbase * 0.5 * S,
        rWheel: 0.27 * S,
        tireW: 0.145 * S,
        groundClearance: 0.17 * S,
        floorY: 0.25 * S,
        floorHalfW: 0.23 * S,
        cowlHalfW: 0.275 * S,
        seatY: 0.77 * S,
        seatZ: -0.18 * S,
        barY: 1.03 * S,
        barHalfW: 0.34 * S,
        rHeadlight: 0.088 * S,
        rFork: 0.022 * S,
        rGrip: 0.021 * S,
        rMirror: 0.052 * S,
        rackY: 0.74 * S,
        rackZ: -wheelbase * 0.5 * S - 0.19 * S,
        boxW: 0.42 * S,
        boxH: 0.32 * S,
        boxD: 0.36 * S,
        hasDeliveryBox,
        hasWindscreen
    });

    const matBody = makeMat('mat_moped_body', 'primary_surface', {
        color: pal.body,
        roughness: Math.min(0.24, roleProfile.roughnessLadder.armorOrPaint || 0.22),
        metalness: 0.12,
        hdrClearcoat: 0.82
    });
    const matSecondary = makeMat('mat_moped_secondary', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.34,
        metalness: 0.06,
        hdrClearcoat: 0.45
    });
    const matSeat = makeMat('mat_moped_seat', 'cloth_accent', {
        color: pal.seat,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matTrim = makeMat('mat_moped_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGrip = makeMat('mat_moped_grip', 'secondary_trim', {
        color: '#22262D',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matChrome = makeMat('mat_moped_chrome', 'metal_hardware', {
        color: '#D8E1EA',
        roughness: 0.20,
        metalness: 0.56,
        hdrMetalness: 0.94
    });
    const matDarkMetal = makeMat('mat_moped_dark_metal', 'metal_hardware', {
        color: '#3B424C',
        roughness: 0.32,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matTire = makeMat('mat_moped_tire', 'secondary_trim', {
        color: '#1F232A',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_moped_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_moped_rotor', 'metal_hardware', {
        color: '#6E7682',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_moped_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.26,
        metalness: 0.20,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_moped_glass', 'glass_clear', {
        color: '#B8E4FA',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_moped_headlight', 'emissive_core', {
        color: lightHex,
        roughness: 0.10,
        metalness: 0.06,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });
    const matTaillight = makeMat('mat_moped_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.06,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });
    const matAmber = makeMat('mat_moped_amber', 'emissive_core', {
        color: '#FF9E2C',
        roughness: 0.16,
        metalness: 0.05,
        emissive: '#FF9E2C',
        emissiveIntensity: nightMode ? 1.05 : 0.18,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 1.05,
        nightUseAccent: false
    });

    const decalSpeedo = makeCanvasDecal('decal_moped_speedo', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#181C24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D8E1EA';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 8 ? '#FF4D4D' : '#EEF5FB';
            ctx.lineWidth = i % 2 === 0 ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.70, cy + Math.sin(a) * r * 0.70);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF5A3C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.45, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D8E1EA';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#9BD8F4';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('KM/H', cx, cy + r * 0.48, w * 0.6);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.18,
        emissive: '#3C6E8F',
        emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: '#3C6E8F',
        dayEmissiveIntensity: 0.08,
        nightEmissive: '#58C4FF',
        nightEmissiveIntensity: 0.9
    });

    const decalFrontBadge = makeCanvasDecal('decal_moped_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = badgeHex;
        ctx.lineWidth = w * 0.08;
        ctx.stroke();
        ctx.fillStyle = '#252A34';
        ctx.font = `bold ${Math.round(w * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M1', cx, cy + 2, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28 });

    const decalPlate = makeCanvasDecal('decal_moped_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(16, 16, w - 32, h * 0.24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO CITY', w * 0.5, 16 + h * 0.12, w * 0.84);
        ctx.fillStyle = '#1E232B';
        ctx.font = `bold ${Math.round(h * 0.36)}px monospace`;
        ctx.fillText('EV-408', w * 0.5, h * 0.66, w * 0.86);
    }, { width: 512, height: 256, transparent: false, roughness: 0.36 });

    const decalCourier = makeCanvasDecal('decal_moped_courier', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = badgeHex;
        ctx.lineWidth = 18;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = badgeHex;
        ctx.fillRect(42, 42, w - 84, h * 0.30);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXPRESS', w * 0.5, 42 + h * 0.15, w * 0.78);
        ctx.fillStyle = '#262B34';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.fillText('CITY POST', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_moped_body) matByName.mat_moped_body.color.set(p.body);
        if (matByName.mat_moped_secondary) matByName.mat_moped_secondary.color.set(p.secondary);
        if (matByName.mat_moped_seat) matByName.mat_moped_seat.color.set(p.seat);
        if (matByName.mat_moped_trim) matByName.mat_moped_trim.color.set(p.trim);
        if (matByName.mat_moped_rim) matByName.mat_moped_rim.color.set(p.rim);
        if (matByName.mat_moped_caliper) matByName.mat_moped_caliper.color.set(p.caliper);
        if (matByName.mat_moped_headlight) {
            matByName.mat_moped_headlight.color.set(lx);
            setDayEmissive(matByName.mat_moped_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_moped_headlight, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-6, 6], z: [-18, 18] }
    }));

    // --- 1. Step-Through Floorboard & Underbody Spine ---
    const floorLen = L.wheelbase * 0.56;
    const floorCenterZ = 0.08 * S;
    const floorDeck = markNamedPart(makeMesh(
        'floorboard_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.floorHalfW * 2, 0.075 * S, floorLen, 0.022 * S, 2, 2.5)),
        matBody
    ));
    floorDeck.position.set(0, L.floorY - 0.032 * S, floorCenterZ);
    chassisPivot.add(floorDeck);

    const underKeel = makeMesh(
        'underbody_keel',
        makeRoundedBox(L.floorHalfW * 1.45, 0.06 * S, floorLen * 0.92, 0.018 * S, 2, 2.4),
        matTrim
    );
    underKeel.position.set(0, L.groundClearance + 0.028 * S, floorCenterZ - 0.02 * S);
    chassisPivot.add(underKeel);

    const floorMat = makeMesh(
        'floorboard_mat',
        makeRoundedBox(L.floorHalfW * 1.72, 0.016 * S, floorLen * 0.84, 0.006 * S, 1, 2.5),
        matTrim
    );
    floorMat.position.set(0, L.floorY + 0.010 * S, floorCenterZ);
    chassisPivot.add(floorMat);

    for (let i = -1; i <= 1; i += 2) {
        for (const xOff of [0.06 * S, 0.14 * S]) {
            const rib = makeMesh(
                `floor_rib_${i > 0 ? 'l' : 'r'}_${Math.round(xOff * 100)}`,
                makeRoundedBox(0.018 * S, 0.012 * S, floorLen * 0.72, 0.004 * S, 1, 2.6),
                matChrome
            );
            rib.position.set(i * xOff, L.floorY + 0.018 * S, floorCenterZ);
            chassisPivot.add(rib);
        }
    }

    // --- 2. Front Leg Shield, Chrome Nose Tie & Glovebox ---
    const shieldBaseZ = L.frontAxleZ - 0.24 * S;
    const shieldH = 0.68 * S;
    const legShield = markNamedPart(makeMesh(
        'front_leg_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(L.floorHalfW * 2.02, shieldH, 0.15 * S, 0.042 * S, { segments: 2, smoothness: 2.35, taper: 0.78 })),
        matBody
    ));
    legShield.position.set(0, L.floorY + shieldH * 0.48, shieldBaseZ + 0.06 * S);
    legShield.rotation.x = -0.24;
    chassisPivot.add(legShield);

    const shieldTrim = makeMesh(
        'front_shield_trim',
        makeRoundedBox(L.floorHalfW * 1.94, shieldH * 0.94, 0.03 * S, 0.012 * S, { segments: 1, smoothness: 2.4, taper: 0.78 }),
        matChrome
    );
    shieldTrim.position.set(0, L.floorY + shieldH * 0.48, shieldBaseZ + 0.125 * S);
    shieldTrim.rotation.x = -0.24;
    chassisPivot.add(shieldTrim);

    const noseTie = makeMesh(
        'front_nose_tie',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.44 * S, 0.075 * S, 0.022 * S, { segments: 2, smoothness: 2.4, taper: 0.76 })),
        matSecondary
    );
    noseTie.position.set(0, L.floorY + 0.42 * S, shieldBaseZ + 0.135 * S);
    noseTie.rotation.x = -0.24;
    chassisPivot.add(noseTie);

    const hornGrille = makeMesh(
        'front_horn_grille',
        makeRecessedPanel(0.088 * S, 0.13 * S, 0.042 * S, 0.014 * S, 0.022 * S, 0.005 * S),
        matChrome
    );
    hornGrille.position.set(0, L.floorY + 0.30 * S, shieldBaseZ + 0.18 * S);
    hornGrille.rotation.x = -0.24;
    chassisPivot.add(hornGrille);

    mountSurfaceDecal('front_badge_decal', noseTie, decalFrontBadge, [0.075 * S, 0.075 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.11 * S]
    });

    const glovebox = makeMesh(
        'inner_glovebox',
        bakeConvexEdgeHighlight(makeRoundedBox(L.floorHalfW * 1.56, 0.30 * S, 0.13 * S, 0.028 * S, 2, 2.4)),
        matSecondary
    );
    glovebox.position.set(0, L.floorY + 0.42 * S, shieldBaseZ - 0.04 * S);
    glovebox.rotation.x = -0.20;
    chassisPivot.add(glovebox);

    const bagHook = makeMesh(
        'bag_hook',
        makeTaperedTube([[0, 0, 0], [0, -0.025 * S, -0.032 * S], [0, 0.012 * S, -0.042 * S]], 0.009 * S, 8, 6),
        matChrome
    );
    bagHook.position.set(0, L.floorY + 0.51 * S, shieldBaseZ - 0.115 * S);
    chassisPivot.add(bagHook);

    // --- 3. Sculpted Rear Monocoque Cowls & Side Louvers ---
    const rearBodyZ = L.rearAxleZ + 0.19 * S;
    const rearBodyLen = 0.72 * S;
    const rearCore = markNamedPart(makeMesh(
        'rear_underseat_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.40 * S, rearBodyLen, 0.045 * S, { segments: 2, smoothness: 2.4, taper: 0.88 })),
        matBody
    ));
    rearCore.position.set(0, L.floorY + 0.28 * S, rearBodyZ);
    chassisPivot.add(rearCore);

    const rearInnerFender = makeMesh(
        'rear_wheel_arch_liner',
        makeRoundedBox(L.tireW + 0.07 * S, 0.06 * S, 0.44 * S, 0.018 * S, 2, 2.5),
        matTrim
    );
    rearInnerFender.position.set(0, L.rWheel * 2 + 0.048 * S, L.rearAxleZ);
    chassisPivot.add(rearInnerFender);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cowl = markNamedPart(makeMesh(
            `rear_side_cowl_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.36 * S, 0.68 * S, 0.052 * S, { segments: 2, smoothness: 2.25, taper: 0.84 })),
            matBody
        ));
        cowl.position.set(sgn * (L.cowlHalfW - 0.065 * S), L.floorY + 0.29 * S, L.rearAxleZ + 0.10 * S);
        cowl.rotation.y = sgn * -0.06;
        chassisPivot.add(cowl);

        const trimStrip = makeMesh(
            `cowl_chrome_strip_${tag}`,
            makeRoundedBox(0.022 * S, 0.022 * S, 0.48 * S, 0.008 * S, 1, 2.5),
            matChrome
        );
        trimStrip.position.set(sgn * (L.cowlHalfW + 0.008 * S), L.floorY + 0.34 * S, L.rearAxleZ + 0.12 * S);
        trimStrip.rotation.y = sgn * -0.06;
        chassisPivot.add(trimStrip);

        const louver = makeMesh(
            `cowl_side_louver_${tag}`,
            makeRecessedPanel(0.036 * S, 0.095 * S, 0.22 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        louver.position.set(sgn * (L.cowlHalfW + 0.002 * S), L.floorY + 0.24 * S, L.rearAxleZ + 0.06 * S);
        chassisPivot.add(louver);

        const footPeg = makeMesh(
            `passenger_footpeg_${tag}`,
            makeRoundedBox(0.085 * S, 0.024 * S, 0.034 * S, 0.008 * S, 1, 2.5),
            matTrim
        );
        footPeg.position.set(sgn * (L.floorHalfW + 0.032 * S), L.floorY + 0.06 * S, L.rearAxleZ + 0.34 * S);
        chassisPivot.add(footPeg);
    }

    // --- 4. Plush Quilted Leather Saddle ---
    const saddleLen = 0.64 * S;
    const saddleBase = makeMesh(
        'saddle_base_pan',
        makeRoundedBox(0.32 * S, 0.045 * S, saddleLen, 0.016 * S, 2, 2.5),
        matTrim
    );
    saddleBase.position.set(0, L.seatY - 0.068 * S, L.seatZ);
    chassisPivot.add(saddleBase);

    const saddleCushion = markNamedPart(makeMesh(
        'saddle_leather_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.31 * S, 0.115 * S, saddleLen * 0.96, 0.042 * S, { segments: 2, smoothness: 2.2, taper: 0.92 })),
        matSeat
    ));
    saddleCushion.position.set(0, L.seatY - 0.01 * S, L.seatZ);
    chassisPivot.add(saddleCushion);

    const saddlePiping = makeMesh(
        'saddle_contrast_piping',
        makeRoundedBox(0.318 * S, 0.016 * S, saddleLen * 0.94, 0.006 * S, 1, 2.6),
        matSecondary
    );
    saddlePiping.position.set(0, L.seatY - 0.042 * S, L.seatZ);
    chassisPivot.add(saddlePiping);

    const saddleStrap = makeMesh(
        'saddle_passenger_strap',
        makeRoundedBox(0.326 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.5),
        matSeat
    );
    saddleStrap.position.set(0, L.seatY + 0.038 * S, L.seatZ - 0.04 * S);
    chassisPivot.add(saddleStrap);

    // --- 5. Asymmetric Drivetrain: Left CVT & Kickstarter, Right Chrome Muffler, Twin Shocks ---
    const cvtCase = markNamedPart(makeMesh(
        'cvt_transmission_case',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.14 * S, 0.38 * S, 0.028 * S, 2, 2.4)),
        matDarkMetal
    ));
    cvtCase.position.set(L.tireW * 0.5 + 0.062 * S, L.rWheel + 0.01 * S, L.rearAxleZ + 0.14 * S);
    chassisPivot.add(cvtCase);

    const kickLever = makeMesh(
        'kickstarter_lever',
        makeTaperedTube([[0, 0, 0], [0.055 * S, -0.02 * S, 0.04 * S], [0.095 * S, -0.02 * S, 0.04 * S]], 0.011 * S, 8, 6),
        matChrome
    );
    kickLever.position.set(L.tireW * 0.5 + 0.095 * S, L.rWheel + 0.03 * S, L.rearAxleZ + 0.18 * S);
    chassisPivot.add(kickLever);

    const mufflerGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0.012 * S],
        [0.052 * S, 0.05 * S],
        [0.056 * S, 0.32 * S],
        [0.042 * S, 0.37 * S],
        [0.024 * S, 0.40 * S],
        [0, 0.40 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matChrome));
    muffler.position.set(-(L.tireW * 0.5 + 0.095 * S), L.rWheel + 0.01 * S, L.rearAxleZ + 0.18 * S);
    muffler.rotation.x = 0.14;
    chassisPivot.add(muffler);
    mufflerGeo.dispose();

    const heatShield = makeMesh(
        'exhaust_heat_shield',
        makeRoundedBox(0.024 * S, 0.068 * S, 0.24 * S, 0.008 * S, 1, 2.5),
        matDarkMetal
    );
    heatShield.position.set(-(L.tireW * 0.5 + 0.148 * S), L.rWheel + 0.032 * S, L.rearAxleZ + 0.02 * S);
    heatShield.rotation.x = 0.14;
    chassisPivot.add(heatShield);

    makeStrutBetween(
        'exhaust_header_pipe',
        [-(L.tireW * 0.5 + 0.075 * S), L.rWheel + 0.01 * S, L.rearAxleZ + 0.16 * S],
        [-0.04 * S, L.groundClearance + 0.06 * S, L.rearAxleZ + 0.40 * S],
        0.018 * S,
        matDarkMetal,
        { parent: chassisPivot }
    );

    makeStrutBetween(
        'rear_axle_shaft',
        [-(L.tireW * 0.5 + 0.08 * S), L.rWheel, L.rearAxleZ],
        [L.tireW * 0.5 + 0.08 * S, L.rWheel, L.rearAxleZ],
        0.020 * S,
        matDarkMetal,
        { parent: chassisPivot }
    );

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shockX = sgn * (L.tireW * 0.5 + 0.055 * S);
        makeStrutBetween(
            `rear_shock_strut_${tag}`,
            [shockX, L.rWheel + 0.02 * S, L.rearAxleZ - 0.02 * S],
            [shockX * 0.92, L.floorY + 0.34 * S, L.rearAxleZ + 0.09 * S],
            0.016 * S,
            matChrome,
            { parent: chassisPivot }
        );
        const coil = makeMesh(
            `rear_shock_coil_${tag}`,
            makeRoundedBox(0.046 * S, 0.16 * S, 0.046 * S, 0.018 * S, 1, 2.4),
            matCaliper
        );
        coil.position.set(shockX * 0.96, L.rWheel + 0.17 * S, L.rearAxleZ + 0.035 * S);
        coil.rotation.x = 0.32;
        chassisPivot.add(coil);
    }

    // --- 6. Rear Wheel Pivot ---
    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, {
        scale: S,
        wheelR: L.rWheel,
        tireW: L.tireW,
        side: 'r',
        spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // --- 7. Left Side Kickstand Pivot ---
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [L.floorHalfW * 0.68, L.groundClearance + 0.02 * S, -0.06 * S], {
        role: 'kickstand_fold',
        axes: ['z'],
        limitsDeg: { z: [-55, 5] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', {
        rot: [0, 0, -0.15 - openAmount * 0.55]
    });
    makeStrutBetween(
        'kickstand_leg',
        [0, 0, 0],
        [0.09 * S, -(L.groundClearance + 0.005 * S), -0.11 * S],
        0.013 * S,
        matDarkMetal,
        { parent: kickstandOffset }
    );
    const standFoot = makeMesh(
        'kickstand_foot',
        makeRoundedBox(0.052 * S, 0.014 * S, 0.062 * S, 0.004 * S, 1, 2.6),
        matDarkMetal
    );
    standFoot.position.set(0.092 * S, -(L.groundClearance + 0.004 * S), -0.112 * S);
    kickstandOffset.add(standFoot);

    // --- 8. Rear Taillight, Turn Signals & License Plate ---
    const rearTailZ = L.rearAxleZ - 0.25 * S;
    const tailBezel = makeMesh(
        'taillight_bezel',
        makeRecessedPanel(0.14 * S, 0.095 * S, 0.055 * S, 0.014 * S, 0.024 * S, 0.005 * S, { upAxis: '-z' }),
        matChrome
    );
    tailBezel.position.set(0, L.floorY + 0.36 * S, rearTailZ);
    chassisPivot.add(tailBezel);

    const tailLens = makeMesh(
        'taillight_lens',
        makeRoundedBox(0.105 * S, 0.062 * S, 0.028 * S, 0.010 * S, 1, 2.6),
        matTaillight,
        false
    );
    tailLens.position.set(0, L.floorY + 0.36 * S, rearTailZ - 0.022 * S);
    chassisPivot.add(tailLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rSig = makeMesh(
            `rear_turn_signal_${tag}`,
            makeRoundedBox(0.048 * S, 0.036 * S, 0.034 * S, 0.012 * S, 1, 2.5),
            matAmber,
            false
        );
        rSig.position.set(sgn * 0.145 * S, L.floorY + 0.35 * S, rearTailZ + 0.015 * S);
        chassisPivot.add(rSig);
    }

    const rearMudflap = makeMesh(
        'rear_mudflap',
        makeRoundedBox(0.18 * S, 0.20 * S, 0.024 * S, 0.008 * S, 1, 2.5),
        matTrim
    );
    rearMudflap.position.set(0, L.floorY + 0.18 * S, rearTailZ - 0.03 * S);
    rearMudflap.rotation.x = 0.22;
    chassisPivot.add(rearMudflap);

    mountSurfaceDecal('rear_license_plate', rearMudflap, decalPlate, [0.155 * S, 0.082 * S], {
        face: '-z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.025 * S]
    });

    const rearReflector = makeMesh(
        'rear_reflector',
        makeRoundedBox(0.075 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.6),
        matTaillight,
        false
    );
    rearReflector.position.set(0, L.floorY + 0.105 * S, rearTailZ - 0.056 * S);
    rearReflector.rotation.x = 0.22;
    chassisPivot.add(rearReflector);

    // --- 9. Cargo Kit: Rear Luggage Rack + Articulated Delivery Top-Case OR Cafe Grab Rail ---
    if (L.hasDeliveryBox) {
        const rackW = L.boxW * 0.42;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `rack_stay_lower_${tag}`,
                [sgn * 0.16 * S, L.floorY + 0.42 * S, L.rearAxleZ + 0.06 * S],
                [sgn * rackW, L.rackY, L.rackZ - 0.12 * S],
                0.012 * S,
                matChrome,
                { parent: chassisPivot }
            );
            makeStrutBetween(
                `rack_stay_upper_${tag}`,
                [sgn * 0.14 * S, L.seatY - 0.03 * S, L.seatZ - 0.22 * S],
                [sgn * rackW, L.rackY, L.rackZ + 0.10 * S],
                0.012 * S,
                matChrome,
                { parent: chassisPivot }
            );
        }
        const rackPlate = makeMesh(
            'rear_rack_plate',
            makeRoundedBox(L.boxW * 0.88, 0.024 * S, L.boxD * 0.86, 0.008 * S, 1, 2.5),
            matDarkMetal
        );
        rackPlate.position.set(0, L.rackY + 0.010 * S, L.rackZ);
        chassisPivot.add(rackPlate);

        const lowerBoxH = L.boxH * 0.70;
        const topcaseBody = markNamedPart(makeMesh(
            'topcase_body',
            makeRecessedPanel(L.boxW, lowerBoxH, L.boxD, 0.026 * S, lowerBoxH * 0.72, 0.014 * S, { upAxis: '+y' }),
            matSecondary
        ));
        topcaseBody.position.set(0, L.rackY + 0.02 * S + lowerBoxH * 0.5, L.rackZ);
        chassisPivot.add(topcaseBody);

        const backrestPad = makeMesh(
            'topcase_backrest_pad',
            makeRoundedBox(L.boxW * 0.62, lowerBoxH * 0.62, 0.048 * S, 0.018 * S, 2, 2.3),
            matSeat
        );
        backrestPad.position.set(0, L.rackY + 0.04 * S + lowerBoxH * 0.52, L.rackZ + L.boxD * 0.5 + 0.018 * S);
        chassisPivot.add(backrestPad);

        mountSurfaceDecal('topcase_courier_decal', topcaseBody, decalCourier, [L.boxW * 0.72, lowerBoxH * 0.66], {
            face: '-z',
            shape: 'rect',
            surfaceOffset: 0.0045
        });

        const lidHingeY = L.rackY + 0.02 * S + lowerBoxH;
        const lidHingeZ = L.rackZ - L.boxD * 0.5 + 0.015 * S;
        const topcaseLidPivot = markNamedPart(mountPivotAtLocal('topcase_lid_pivot', chassisPivot, [0, lidHingeY, lidHingeZ], {
            role: 'lid_hinge',
            axes: ['x'],
            limitsDeg: { x: [-95, 0] }
        }));
        const lidOffset = makeOffsetGroup(topcaseLidPivot, 'topcase_lid_offset', {
            rot: [-openAmount * 1.15, 0, 0]
        });
        const lidH = L.boxH * 0.34;
        const topcaseLid = markNamedPart(makeMesh(
            'topcase_lid',
            bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 1.03, lidH, L.boxD * 1.03, 0.028 * S, { segments: 2, smoothness: 2.35, taper: 0.90 })),
            matBody
        ));
        topcaseLid.position.set(0, lidH * 0.45, L.boxD * 0.5 - 0.015 * S);
        lidOffset.add(topcaseLid);

        const lidLatch = makeMesh(
            'topcase_latch',
            makeRoundedBox(0.075 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.6),
            matChrome
        );
        lidLatch.position.set(0, 0.012 * S, L.boxD + 0.004 * S);
        lidOffset.add(lidLatch);
    } else {
        const grabRail = makeMesh(
            'passenger_grab_rail',
            makeTaperedTube([
                [0.14 * S, L.seatY - 0.03 * S, L.seatZ - 0.20 * S],
                [0.14 * S, L.seatY - 0.01 * S, L.seatZ - 0.36 * S],
                [0, L.seatY + 0.01 * S, L.seatZ - 0.40 * S],
                [-0.14 * S, L.seatY - 0.01 * S, L.seatZ - 0.36 * S],
                [-0.14 * S, L.seatY - 0.03 * S, L.seatZ - 0.20 * S]
            ], 0.014 * S, 14, 8),
            matChrome
        );
        chassisPivot.add(grabRail);
    }

    // --- 10. Front Steering Assembly (Fork, Mudguard, Handlebar Nacelle, Headlight, Mirrors, Windscreen, Front Wheel) ---
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.rWheel, L.frontAxleZ], {
        role: 'wheel_steer',
        axes: ['y'],
        limitsDeg: { y: [-38, 38] }
    }));

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, 0, 0], {
        role: 'wheel_roll',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S,
        wheelR: L.rWheel,
        tireW: L.tireW,
        side: 'l',
        spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const forkTopY = L.barY - L.rWheel;
    const forkHalfX = L.tireW * 0.5 + 0.038 * S;
    makeStrutBetween(
        'front_axle_shaft',
        [-forkHalfX - 0.02 * S, 0, 0],
        [forkHalfX + 0.02 * S, 0, 0],
        0.018 * S,
        matDarkMetal,
        { parent: steerFrontPivot }
    );

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `front_fork_lower_${tag}`,
            [sgn * forkHalfX, 0, 0],
            [sgn * forkHalfX, forkTopY * 0.48, -0.055 * S],
            L.rFork,
            matChrome,
            { parent: steerFrontPivot }
        );
        makeStrutBetween(
            `front_fork_upper_${tag}`,
            [sgn * forkHalfX, forkTopY * 0.44, -0.050 * S],
            [sgn * (forkHalfX * 0.78), forkTopY - 0.02 * S, -0.115 * S],
            L.rFork * 1.18,
            matDarkMetal,
            { parent: steerFrontPivot }
        );
    }

    const forkCrown = makeMesh(
        'front_fork_crown',
        makeRoundedBox(forkHalfX * 2.2, 0.048 * S, 0.095 * S, 0.014 * S, 1, 2.5),
        matDarkMetal
    );
    forkCrown.position.set(0, L.rWheel + 0.095 * S, -0.055 * S);
    steerFrontPivot.add(forkCrown);

    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.046 * S, 0.048 * S, 8, 16, Math.PI * 0.78);
    fenderGeo.rotateY(Math.PI * 0.5);
    fenderGeo.scale(1.65, 1.0, 1.0);
    const frontMudguard = markNamedPart(makeMesh('front_mudguard', fenderGeo, matBody));
    frontMudguard.position.set(0, 0, 0);
    frontMudguard.rotation.x = -0.18;
    steerFrontPivot.add(frontMudguard);
    fenderGeo.dispose();

    const mudguardCrest = makeMesh(
        'front_mudguard_crest',
        makeRoundedBox(0.022 * S, 0.028 * S, 0.14 * S, 0.008 * S, 1, 2.5),
        matChrome
    );
    mudguardCrest.position.set(0, L.rWheel + 0.095 * S, 0.09 * S);
    mudguardCrest.rotation.x = 0.24;
    steerFrontPivot.add(mudguardCrest);

    // Handlebar Nacelle & Speedometer
    const nacelleZ = -0.115 * S;
    const nacelle = markNamedPart(makeMesh(
        'handlebar_nacelle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.135 * S, 0.20 * S, 0.042 * S, 2, 2.3)),
        matBody
    ));
    nacelle.position.set(0, forkTopY, nacelleZ);
    steerFrontPivot.add(nacelle);

    const speedoBezelGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.058 * S, 0.018 * S],
        [0.052 * S, 0.024 * S],
        [0, 0.024 * S]
    ], 14);
    const speedoBezel = makeMesh('speedometer_bezel', speedoBezelGeo, matChrome);
    speedoBezel.position.set(0, forkTopY + 0.062 * S, nacelleZ - 0.01 * S);
    speedoBezel.rotation.x = -0.35;
    steerFrontPivot.add(speedoBezel);
    speedoBezelGeo.dispose();

    mountSurfaceDecal('speedometer_dial_decal', speedoBezel, decalSpeedo, [0.092 * S, 0.092 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // Round Retro Headlight & Front Turn Signals
    const hlRingGeo = makeLatheProfile([
        [0, 0],
        [L.rHeadlight * 1.06, 0],
        [L.rHeadlight * 1.10, 0.036 * S],
        [L.rHeadlight * 0.98, 0.052 * S],
        [0, 0.052 * S]
    ], 16);
    hlRingGeo.rotateX(Math.PI * 0.5);
    const hlHousing = markNamedPart(makeMesh('headlight_housing', hlRingGeo, matChrome));
    hlHousing.position.set(0, forkTopY, nacelleZ + 0.082 * S);
    steerFrontPivot.add(hlHousing);
    hlRingGeo.dispose();

    const hlLensGeo = makeLatheProfile([
        [0, 0],
        [L.rHeadlight * 0.90, 0],
        [L.rHeadlight * 0.86, 0.018 * S],
        [L.rHeadlight * 0.45, 0.030 * S],
        [0, 0.034 * S]
    ], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, forkTopY, nacelleZ + 0.122 * S);
    steerFrontPivot.add(hlLens);
    hlLensGeo.dispose();

    // Handlebars, Grips, Brake Levers, Turn Signals & Mirrors
    makeStrutBetween(
        'handlebar_tube',
        [-L.barHalfW, forkTopY, nacelleZ - 0.025 * S],
        [L.barHalfW, forkTopY, nacelleZ - 0.025 * S],
        0.015 * S,
        matChrome,
        { parent: steerFrontPivot }
    );

    const gripGeo = makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.15, 0],
        [L.rGrip * 1.15, 0.015 * S],
        [L.rGrip, 0.022 * S],
        [L.rGrip, 0.125 * S],
        [0, 0.125 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matGrip);
        grip.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        grip.position.set(sgn * (L.barHalfW - 0.125 * S), forkTopY, nacelleZ - 0.025 * S);
        steerFrontPivot.add(grip);

        const barEnd = makeMesh(
            `bar_end_weight_${tag}`,
            makeRoundedBox(0.024 * S, 0.032 * S, 0.032 * S, 0.010 * S, 1, 2.5),
            matChrome
        );
        barEnd.position.set(sgn * (L.barHalfW + 0.010 * S), forkTopY, nacelleZ - 0.025 * S);
        steerFrontPivot.add(barEnd);

        const lever = makeMesh(
            `brake_lever_${tag}`,
            makeRoundedBox(0.11 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6),
            matChrome
        );
        lever.position.set(sgn * (L.barHalfW - 0.065 * S), forkTopY - 0.010 * S, nacelleZ + 0.026 * S);
        lever.rotation.y = sgn * -0.18;
        steerFrontPivot.add(lever);

        const fSig = makeMesh(
            `front_turn_signal_${tag}`,
            makeRoundedBox(0.048 * S, 0.032 * S, 0.038 * S, 0.010 * S, 1, 2.5),
            matAmber,
            false
        );
        fSig.position.set(sgn * 0.165 * S, forkTopY - 0.015 * S, nacelleZ + 0.075 * S);
        steerFrontPivot.add(fSig);

        const mirrorStalk = makeMesh(
            `mirror_stalk_${tag}`,
            makeTaperedTube([
                [sgn * 0.17 * S, forkTopY + 0.04 * S, nacelleZ],
                [sgn * 0.22 * S, forkTopY + 0.15 * S, nacelleZ - 0.015 * S],
                [sgn * 0.28 * S, forkTopY + 0.19 * S, nacelleZ - 0.025 * S]
            ], 0.007 * S, 8, 6),
            matChrome
        );
        steerFrontPivot.add(mirrorStalk);

        const mirrorHead = makeMesh(
            `mirror_head_${tag}`,
            makeRoundedBox(L.rMirror * 1.9, L.rMirror * 1.5, 0.028 * S, 0.014 * S, 2, 2.2),
            matChrome
        );
        mirrorHead.position.set(sgn * 0.295 * S, forkTopY + 0.20 * S, nacelleZ - 0.025 * S);
        mirrorHead.rotation.y = sgn * 0.22;
        steerFrontPivot.add(mirrorHead);

        const mirrorGlass = makeMesh(
            `mirror_glass_${tag}`,
            makeRoundedBox(L.rMirror * 1.55, L.rMirror * 1.18, 0.008 * S, 0.004 * S, 1, 2.6),
            matGlass,
            false
        );
        mirrorGlass.position.set(sgn * 0.292 * S, forkTopY + 0.20 * S, nacelleZ - 0.038 * S);
        mirrorGlass.rotation.y = sgn * 0.22;
        steerFrontPivot.add(mirrorGlass);
    }
    gripGeo.dispose();

    // Optional Curved Acrylic Commuter Windscreen
    if (L.hasWindscreen) {
        const screenGroup = makeGroup('windscreen_assembly');
        const screenGlass = markNamedPart(makeMesh(
            'commuter_windscreen',
            makeCurvedPatch(0.42 * S, 0.34 * S, 0.010 * S, 0.55, 0.15, { segX: 10, segY: 6, oval: 0.25 }),
            matGlass,
            false
        ));
        screenGlass.position.set(0, forkTopY + 0.24 * S, nacelleZ + 0.075 * S);
        screenGlass.rotation.x = -0.22;
        screenGroup.add(screenGlass);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `windscreen_stay_${tag}`,
                [sgn * 0.115 * S, forkTopY + 0.035 * S, nacelleZ + 0.045 * S],
                [sgn * 0.125 * S, forkTopY + 0.19 * S, nacelleZ + 0.075 * S],
                0.008 * S,
                matChrome,
                { parent: screenGroup }
            );
            const clampMesh = makeMesh(
                `windscreen_clamp_${tag}`,
                makeRoundedBox(0.028 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.6),
                matDarkMetal
            );
            clampMesh.position.set(sgn * 0.125 * S, forkTopY + 0.19 * S, nacelleZ + 0.078 * S);
            screenGroup.add(clampMesh);
        }
        steerFrontPivot.add(screenGroup);
    }

    // --- 11. Sockets & Analytical Colliders ---
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.045 * S, L.seatZ + 0.04 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.rackY + 0.05 * S, L.rackZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('exhaust_fx', chassisPivot, [-(L.tireW * 0.5 + 0.095 * S), L.rWheel + 0.065 * S, L.rearAxleZ - 0.22 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(chassisPivot, {
        name: 'col_moped_body',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}