// Asset: breaching_shotgun_scabbard | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'breaching_shotgun_scabbard',
    name: 'Breaching Shotgun Scabbard',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_retention_flap', 'weapon_scabbard'],
    sceneTags: ['tactical', 'military', 'wearable', 'scabbard', 'breacher', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_od', options: ['tactical_od', 'coyote_tan', 'swat_obsidian'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        lengthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasShellCard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Breacher Standard', values: { colorway: 'tactical_od', strapMode: 'tucked', lengthRatio: 1.0, openAmount: 0.0, hasShellCard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Entry Compact', values: { colorway: 'coyote_tan', strapMode: 'tucked', lengthRatio: 0.85, openAmount: 0.0, hasShellCard: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Breacher Rig', values: { colorway: 'tactical_od', strapMode: 'worn', lengthRatio: 1.2, openAmount: 0.2, hasShellCard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Raid Ready', values: { colorway: 'swat_obsidian', strapMode: 'worn', lengthRatio: 1.05, openAmount: 0.8, hasShellCard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slick Coyote Sling', values: { colorway: 'coyote_tan', strapMode: 'worn', lengthRatio: 0.95, openAmount: 0.4, hasShellCard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['breaching_shotgun_short', 'tactical_plate_carrier', 'door_breach_charge', 'swat_ballistic_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        makeTorsoConformedStrap, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_od', 'coyote_tan', 'swat_obsidian'], 'tactical_od');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const lengthRatio = clamp(options.lengthRatio, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasShellCard = options.hasShellCard !== undefined ? Boolean(options.hasShellCard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, lengthRatio, openAmount, hasShellCard, nightMode, scale: S });

    const PALETTES = {
        tactical_od: { fabric: '#4B5743', trim: '#2E342D', rubber: '#262A2E', metal: '#434A54', brass: '#D4A24C', accent: '#C93B4B', beacon: '#FF9E2C' },
        coyote_tan: { fabric: '#9E8360', trim: '#5E4B35', rubber: '#322C26', metal: '#4A4640', brass: '#D4A24C', accent: '#B84233', beacon: '#00E5FF' },
        swat_obsidian: { fabric: '#363C45', trim: '#22262C', rubber: '#1B1E23', metal: '#525964', brass: '#C99A49', accent: '#D64550', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_od;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('ammo_quiver', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const scabLen = 0.62 * S * lengthRatio;
    const mouthW = 0.168 * S;
    const bootW = 0.112 * S;
    const scabD = 0.092 * S;
    const plateD = 0.022 * S;
    const backClear = Math.max(0.022 * S, (clr.backClearZ || 0.026) * S);

    const L = strictLayout({
        S,
        scabLen,
        mouthW,
        bootW,
        scabD,
        plateW: 0.146 * S,
        plateH: 0.25 * S,
        plateD,
        swayPivotY: 0.10 * S,
        swayPivotZ: backClear + scabD * 0.52,
        bodyCenterY: -0.14 * S,
        mouthY: -0.14 * S + scabLen * 0.5,
        bootY: -0.14 * S - scabLen * 0.5,
        cantRad: -0.24,
        rShell: 0.0115 * S,
        rRim: 0.0132 * S,
        rGrommet: 0.015 * S,
        rRivet: 0.0055 * S,
        rBeacon: 0.011 * S
    });

    const matFabric = makeMat('mat_scab_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_scab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.05, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_scab_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_scab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_scab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_scab_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.46, metalness: 0.04
    });
    const matInterior = makeMat('mat_scab_interior', 'primary_surface', {
        color: '#1C2026', roughness: 0.90, metalness: 0.0
    });
    const matBeacon = makeMat('mat_scab_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('decal_breacher_patch', (ctx, w, h) => {
        ctx.fillStyle = '#23282E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.028);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12G BRCH', w * 0.5, h * 0.38, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillText('ENTRY UNIT 04', w * 0.5, h * 0.72, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_od;
        if (matByName.mat_scab_fabric) matByName.mat_scab_fabric.color.set(p.fabric);
        if (matByName.mat_scab_trim) matByName.mat_scab_trim.color.set(p.trim);
        if (matByName.mat_scab_rubber) matByName.mat_scab_rubber.color.set(p.rubber);
        if (matByName.mat_scab_metal) matByName.mat_scab_metal.color.set(p.metal);
        if (matByName.mat_scab_brass) matByName.mat_scab_brass.color.set(p.brass);
        if (matByName.mat_scab_accent) matByName.mat_scab_accent.color.set(p.accent);
        if (matByName.mat_scab_beacon) {
            matByName.mat_scab_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_scab_beacon, p.beacon, 0.20);
            setNightEmissive(matByName.mat_scab_beacon, p.beacon, 1.45);
        }
    });

    // Rear MOLLE mounting plate on animGroup (back face at z = 0 facing -Z)
    const mollePlate = markNamedPart(makeMesh(
        'molle_backplate',
        makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * S, 2, 2.3),
        matTrim
    ));
    mollePlate.position.set(0, L.swayPivotY - 0.04 * S, L.plateD * 0.5);
    animGroup.add(mollePlate);

    for (let i = 0; i < 4; i++) {
        const wy = L.swayPivotY + (0.045 - i * 0.056) * S;
        const backWeb = makeMesh(
            `molle_back_strap_${i}`,
            makeRoundedBox(L.plateW * 0.90, 0.024 * S, 0.009 * S, 0.003 * S, 2, 2.2),
            matFabric
        );
        backWeb.position.set(0, wy, 0.0045 * S);
        animGroup.add(backWeb);
    }

    for (const sgn of [-1, 1]) {
        const clip = makeMesh(
            `molle_malice_clip_${sgn < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.022 * S, L.plateH * 0.84, 0.012 * S, 0.004 * S, 2, 2.2),
            matMetal
        );
        clip.position.set(sgn * 0.042 * S, L.swayPivotY - 0.04 * S, 0.006 * S);
        animGroup.add(clip);
    }

    // Optional torso-conformed cross-chest tactical sling when strapMode === 'worn'
    if (strapMode === 'worn') {
        const startAnchor = [0.052 * S, L.swayPivotY + 0.065 * S, L.plateD * 0.75];
        const endAnchor = [-0.048 * S, L.swayPivotY - 0.145 * S, L.plateD * 0.75];
        const slingGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
            mode: 'cross_chest',
            strapWidth: 0.044 * S,
            strapThick: 0.009 * S,
            clearance: 0.014 * S,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        const slingMesh = markNamedPart(makeMesh('tactical_cross_sling', slingGeo, matTrim));
        animGroup.add(slingMesh);

        const padGeo = makeRoundedBox(0.062 * S, 0.11 * S, 0.022 * S, 0.008 * S, 2, 2.4);
        const padMesh = makeMesh('sling_shoulder_pad', padGeo, matFabric);
        padMesh.position.set(0.055 * S, L.swayPivotY + 0.08 * S, L.plateD * 0.65);
        padMesh.rotation.set(0.25, 0, -0.22);
        animGroup.add(padMesh);
    } else {
        for (const sgn of [-1, 1]) {
            const tab = makeMesh(
                `tucked_loop_${sgn < 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.028 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.3),
                matFabric
            );
            tab.position.set(sgn * 0.058 * S, L.swayPivotY + 0.055 * S, L.plateD * 0.85);
            animGroup.add(tab);
        }
    }

    // Sway pivot anchored at upper-back mounting point (Zeroed Rest Pose)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Bridge struts from MOLLE backplate into sway hub (zero floating)
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `mount_bridge_${sgn < 0 ? 'l' : 'r'}`,
            [sgn * 0.045 * S, L.swayPivotY + 0.02 * S, L.plateD * 0.6],
            [sgn * 0.048 * S, L.swayPivotY + 0.01 * S, L.swayPivotZ + 0.012 * S],
            0.011 * S,
            matMetal,
            { embed: 0.014 * S, parent: animGroup }
        );
    }

    // Diagonal breacher cant sunk into offset group
    const packSwayOffset = makeOffsetGroup(packSwayPivot, 'pack_sway_offset', { rot: [0, 0, L.cantRad] });

    // Primary tapered ballistic nylon sheath body
    const scabBody = markNamedPart(makeMesh(
        'scabbard_body',
        makeRoundedBox(L.bootW, L.scabLen, L.scabD, 0.020 * S, {
            segments: 3, smoothness: 2.4, taper: L.mouthW / L.bootW, taperAnchor: 'bottom'
        }),
        matFabric
    ));
    scabBody.position.set(0, L.bodyCenterY, 0);
    packSwayOffset.add(scabBody);

    // Recessed padded mouth collar (+Y opening so shotgun receiver cavity is genuinely hollow)
    const mouthCollar = markNamedPart(makeMesh(
        'scabbard_mouth_collar',
        makeRecessedPanel(L.mouthW * 1.03, 0.056 * S, L.scabD * 1.04, 0.018 * S, 0.042 * S, 0.007 * S, { upAxis: '+y' }),
        matTrim
    ));
    mouthCollar.position.set(0, L.mouthY + 0.006 * S, 0);
    packSwayOffset.add(mouthCollar);

    const throatLiner = makeMesh(
        'scabbard_throat_liner',
        makeRoundedBox(L.mouthW * 0.78, 0.014 * S, L.scabD * 0.74, 0.004 * S, 2, 2.2),
        matInterior
    );
    throatLiner.position.set(0, L.mouthY - 0.004 * S, 0);
    packSwayOffset.add(throatLiner);

    // Heavy rubberized muzzle boot + bottom brass drainage grommet
    const muzzleBoot = markNamedPart(makeMesh(
        'scabbard_muzzle_boot',
        makeRoundedBox(L.bootW * 1.09, 0.115 * S, L.scabD * 1.09, 0.018 * S, {
            segments: 3, smoothness: 2.35, taper: 1.06, taperAnchor: 'bottom'
        }),
        matRubber
    ));
    muzzleBoot.position.set(0, L.bootY + 0.036 * S, 0);
    packSwayOffset.add(muzzleBoot);

    const grommetGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rGrommet * 0.62, -0.006 * S],
        [L.rGrommet, -0.003 * S],
        [L.rGrommet, 0.006 * S],
        [0, 0.006 * S]
    ], 14);
    const grommetMesh = makeMesh('muzzle_drain_grommet', grommetGeo, matBrass);
    grommetMesh.position.set(0, L.bootY - 0.020 * S, 0);
    packSwayOffset.add(grommetMesh);

    // Molded Kydex upper reinforcement plate (+Z outer face) + Velcro morale stencil patch
    const kydexPlate = markNamedPart(makeMesh(
        'kydex_guard_plate',
        makeRoundedBox(L.mouthW * 0.80, 0.155 * S, 0.020 * S, 0.007 * S, 2, 2.3),
        matTrim
    ));
    kydexPlate.position.set(0, L.mouthY - 0.105 * S, L.scabD * 0.48);
    packSwayOffset.add(kydexPlate);

    mountSurfaceDecal('decal_tactical_patch', kydexPlate, matPatchDecal, [0.096 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayOffset
    });

    // Outer PALS / MOLLE webbing ladders (+Z face below Kydex guard)
    for (let i = 0; i < 4; i++) {
        const t = i / 3;
        const rowY = L.mouthY - (0.22 + i * 0.058) * S;
        const rowW = (L.mouthW * (0.86 - t * 0.16));
        const molleBar = makeMesh(
            `front_molle_row_${i}`,
            makeRoundedBox(rowW, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matTrim
        );
        molleBar.position.set(0, rowY, L.scabD * 0.49);
        packSwayOffset.add(molleBar);
    }

    // Chunky anodized reinforcement rivets on Kydex guard and muzzle boot
    const rivetPositions = [
        [-L.mouthW * 0.34, L.mouthY - 0.045 * S, L.scabD * 0.56],
        [L.mouthW * 0.34, L.mouthY - 0.045 * S, L.scabD * 0.56],
        [-L.mouthW * 0.34, L.mouthY - 0.162 * S, L.scabD * 0.56],
        [L.mouthW * 0.34, L.mouthY - 0.162 * S, L.scabD * 0.56],
        [-L.bootW * 0.40, L.bootY + 0.078 * S, L.scabD * 0.53],
        [L.bootW * 0.40, L.bootY + 0.078 * S, L.scabD * 0.53]
    ];
    for (let i = 0; i < rivetPositions.length; i++) {
        const rp = rivetPositions[i];
        const rivet = makeMesh(
            `kydex_rivet_${i}`,
            new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.008 * S, 8),
            matMetal
        );
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(rp[0], rp[1], rp[2]);
        packSwayOffset.add(rivet);
    }

    // Side D-ring sling anchors on upper & lower flanks
    for (const sgn of [-1, 1]) {
        const ringY = L.mouthY - 0.07 * S;
        const tab = makeMesh(
            `side_dring_tab_${sgn < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.032 * S, 0.028 * S, 0.005 * S, 2, 2.2),
            matTrim
        );
        tab.position.set(sgn * (L.mouthW * 0.49), ringY, 0);
        packSwayOffset.add(tab);

        const dRing = makeMesh(
            `side_dring_${sgn < 0 ? 'l' : 'r'}`,
            new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12),
            matMetal
        );
        dRing.rotation.y = Math.PI * 0.5;
        dRing.position.set(sgn * (L.mouthW * 0.53), ringY, 0);
        packSwayOffset.add(dRing);
    }

    // Asymmetric 6-shell 12-gauge breaching shell card (-X side, controlled by hasShellCard)
    if (hasShellCard) {
        const cardW = 0.024 * S;
        const cardH = 0.215 * S;
        const cardD = 0.068 * S;
        const cardX = -(L.mouthW * 0.44 + cardW * 0.35);
        const cardY = L.bodyCenterY + 0.03 * S;
        const shellCard = markNamedPart(makeMesh(
            'breacher_shell_card',
            makeRoundedBox(cardW, cardH, cardD, 0.006 * S, 2, 2.3),
            matTrim
        ));
        shellCard.position.set(cardX, cardY, 0.006 * S);
        packSwayOffset.add(shellCard);

        const hullGeo = makeLatheProfile([
            [0, 0],
            [L.rShell, 0],
            [L.rShell, 0.044 * S],
            [L.rShell * 0.86, 0.048 * S],
            [0, 0.048 * S]
        ], 10);
        const brassGeo = makeLatheProfile([
            [0, -0.014 * S],
            [L.rRim, -0.014 * S],
            [L.rRim, -0.010 * S],
            [L.rShell * 1.04, -0.009 * S],
            [L.rShell * 1.04, 0.003 * S],
            [0, 0.003 * S]
        ], 10);

        for (let i = 0; i < 6; i++) {
            const sy = cardY + (0.078 - i * 0.031) * S;
            const tiltZ = (rand() - 0.5) * 0.06;
            const loop = makeMesh(
                `shell_elastic_loop_${i}`,
                makeRoundedBox(0.026 * S, 0.018 * S, 0.030 * S, 0.004 * S, 2, 2.2),
                matRubber
            );
            loop.position.set(cardX - 0.012 * S, sy, 0.006 * S);
            packSwayOffset.add(loop);

            const shellGroup = new THREE.Group();
            shellGroup.name = `breach_shell_${i}`;
            shellGroup.position.set(cardX - 0.018 * S, sy, 0.022 * S);
            shellGroup.rotation.set(Math.PI * 0.5, 0, tiltZ);
            shellGroup.add(
                makeMesh(`shell_hull_${i}`, hullGeo, matAccent),
                makeMesh(`shell_brass_${i}`, brassGeo, matBrass)
            );
            packSwayOffset.add(shellGroup);
        }
    }

    // Asymmetric tactical utility pouch + night strobe beacon (+X side)
    const pouchX = L.mouthW * 0.44 + 0.024 * S;
    const pouchY = L.bodyCenterY - 0.05 * S;
    const sidePouch = markNamedPart(makeMesh(
        'side_utility_pouch',
        makeRoundedBox(0.046 * S, 0.135 * S, 0.064 * S, 0.012 * S, 2, 2.4),
        matFabric
    ));
    sidePouch.position.set(pouchX, pouchY, 0.004 * S);
    packSwayOffset.add(sidePouch);

    const pouchFlap = makeMesh(
        'side_pouch_flap',
        makeRoundedBox(0.050 * S, 0.042 * S, 0.068 * S, 0.010 * S, 2, 2.3),
        matTrim
    );
    pouchFlap.position.set(pouchX + 0.002 * S, pouchY + 0.048 * S, 0.004 * S);
    packSwayOffset.add(pouchFlap);

    const beaconHousing = makeMesh(
        'strobe_beacon_housing',
        makeRoundedBox(0.026 * S, 0.044 * S, 0.024 * S, 0.006 * S, 2, 2.3),
        matRubber
    );
    beaconHousing.position.set(pouchX + 0.018 * S, pouchY - 0.005 * S, 0.020 * S);
    packSwayOffset.add(beaconHousing);

    const beaconLens = markNamedPart(makeMesh(
        'strobe_beacon_lens',
        new THREE.SphereGeometry(L.rBeacon, 10, 8),
        matBeacon,
        false
    ));
    beaconLens.scale.set(0.85, 1.15, 0.85);
    beaconLens.position.set(pouchX + 0.024 * S, pouchY - 0.005 * S, 0.026 * S);
    packSwayOffset.add(beaconLens);

    // Front buckle receiver mounted on upper Kydex face
    const buckleFemale = markNamedPart(makeMesh(
        'retention_buckle_female',
        makeRoundedBox(0.042 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.2),
        matMetal
    ));
    buckleFemale.position.set(0, L.mouthY - 0.022 * S, L.scabD * 0.56);
    packSwayOffset.add(buckleFemale);

    // Articulated top quick-release retention strap flap (lid_pivot at upper-rear rim)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', packSwayOffset, [0, L.mouthY + 0.024 * S, -L.scabD * 0.44], {
        role: 'retention_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));

    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

    const strapCurvePts = [
        [0, -0.012 * S, 0],
        [0, 0.032 * S, L.scabD * 0.14],
        [0, 0.056 * S, L.scabD * 0.48],
        [0, 0.032 * S, L.scabD * 0.84],
        [0, -0.026 * S, L.scabD * 1.00]
    ];
    const retentionStrap = markNamedPart(makeMesh(
        'retention_strap_arch',
        makeTaperedTube(strapCurvePts, 0.016 * S, 16, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] }),
        matTrim
    ));
    lidOffset.add(retentionStrap);

    const buckleMale = makeMesh(
        'retention_buckle_male',
        makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.2),
        matMetal
    );
    buckleMale.position.set(0, -0.024 * S, L.scabD * 1.01);
    lidOffset.add(buckleMale);

    const pullTab = makeMesh(
        'retention_pull_tab',
        makeRoundedBox(0.028 * S, 0.022 * S, 0.009 * S, 0.003 * S, 2, 2.2),
        matAccent
    );
    pullTab.position.set(0, -0.044 * S, L.scabD * 1.03);
    pullTab.rotation.x = -0.22;
    lidOffset.add(pullTab);

    // Standard sockets
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('weapon_draw', packSwayOffset, [0, L.mouthY + 0.02 * S, 0], [0, 0, 0], { accepts: ['weapon_ranged'] });
    addSocket('side_pouch_slot', packSwayOffset, [pouchX + 0.025 * S, pouchY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });

    // Analytical colliders
    addCollider({
        name: 'col_scabbard_body',
        type: 'box',
        parentNode: packSwayOffset,
        center: [0, L.bodyCenterY, 0],
        halfExtents: [L.mouthW * 0.68, L.scabLen * 0.54, L.scabD * 0.62],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_molle_plate',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.swayPivotY - 0.04 * S, L.plateD * 0.5],
        halfExtents: [L.plateW * 0.52, L.plateH * 0.52, L.plateD * 0.6],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}