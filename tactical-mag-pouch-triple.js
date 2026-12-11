// Asset: tactical_mag_pouch_triple | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical triple 5.56 magazine pouch placard with MOLLE backing, articulated storm flaps/bungees, sliding mag & side gear.

export const meta = {
    id: 'tactical_mag_pouch_triple',
    name: 'Tactical Triple Mag Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'openable_flaps', 'ammo_storage', 'molle_modular'],
    sceneTags: ['tactical', 'military', 'mag_pouch', 'ammo_quiver', 'wearable', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ranger_od',
            options: ['ranger_od', 'coyote_tan', 'night_ops']
        },
        strapMode: {
            type: 'select',
            group: 'structure',
            default: 'tucked',
            options: ['tucked', 'worn']
        },
        pouchStyle: {
            type: 'select',
            group: 'structure',
            default: 'flap_cover',
            options: ['flap_cover', 'open_bungee']
        },
        hasSideGear: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.15,
            min: 0.0,
            max: 1.0,
            step: 0.15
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
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Ranger OD Flap Rig',
            values: {
                colorway: 'ranger_od',
                strapMode: 'tucked',
                pouchStyle: 'flap_cover',
                hasSideGear: true,
                openAmount: 0.15,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Minimal Coyote Speed',
            values: {
                colorway: 'coyote_tan',
                strapMode: 'tucked',
                pouchStyle: 'open_bungee',
                hasSideGear: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Full Harness Loadout',
            values: {
                colorway: 'coyote_tan',
                strapMode: 'worn',
                pouchStyle: 'flap_cover',
                hasSideGear: true,
                openAmount: 0.3,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Ops Reload',
            values: {
                colorway: 'night_ops',
                strapMode: 'worn',
                pouchStyle: 'open_bungee',
                hasSideGear: true,
                openAmount: 0.6,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Open Bungee Placard',
            values: {
                colorway: 'night_ops',
                strapMode: 'tucked',
                pouchStyle: 'open_bungee',
                hasSideGear: true,
                openAmount: 0.45,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['tactical_plate_carrier', 'combat_rifle_carbine', 'tactical_helmet_nvg', 'ammo_crate_military'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_od', 'coyote_tan', 'night_ops'], 'ranger_od');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const pouchStyle = pick(options.pouchStyle, ['flap_cover', 'open_bungee'], 'flap_cover');
    const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pouchStyle, hasSideGear, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_od: {
            cordura: '#485642',
            webbing: '#353F31',
            polymer: '#30353A',
            hardware: '#8C949E',
            accent: '#C69749',
            emissive: '#39FF88',
            patchBg: '#2C3429',
            patchInk: '#E3D5B8'
        },
        coyote_tan: {
            cordura: '#9C8260',
            webbing: '#735D42',
            polymer: '#3A3632',
            hardware: '#B49354',
            accent: '#5A3E28',
            emissive: '#FF9E2C',
            patchBg: '#5C4831',
            patchInk: '#FFF2DC'
        },
        night_ops: {
            cordura: '#2E343C',
            webbing: '#1F242A',
            polymer: '#414954',
            hardware: '#A8B4C2',
            accent: '#C93B4B',
            emissive: '#00E5FF',
            patchBg: '#1A1E24',
            patchInk: '#CFE6F5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_od;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('ammo_quiver', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        placardW: 0.278 * S,
        placardH: 0.172 * S,
        placardD: 0.016 * S,
        bayW: 0.078 * S,
        bayH: 0.148 * S,
        bayD: 0.052 * S,
        bayPitchX: 0.088 * S,
        bayCenterY: -0.008 * S,
        bayCenterZ: 0.044 * S,
        bayTopY: 0.066 * S,
        magW: 0.062 * S,
        magH: 0.178 * S,
        magD: 0.032 * S,
        flapH: 0.086 * S,
        flapThick: 0.010 * S,
        swayPivotY: 0.076 * S,
        swayPivotZ: 0.016 * S,
        rSnap: 0.0065 * S,
        rGrommet: 0.0075 * S,
        rCord: 0.0036 * S,
        rChem: 0.0085 * S,
        chemLen: 0.128 * S,
        backClearZ: Math.max(0.0, (clr.mountZ || 0) * S)
    });

    const matCordura = makeMat('mat_pouch_cordura', 'primary_surface', {
        color: pal.cordura,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_pouch_webbing', 'secondary_trim', {
        color: pal.webbing,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'cloth'
    });
    const matPolymer = makeMat('mat_pouch_polymer', 'secondary_trim', {
        color: pal.polymer,
        roughness: 0.46,
        metalness: 0.08,
        microKind: 'knurled_grip'
    });
    const matHardware = makeMat('mat_pouch_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_pouch_accent', 'cloth_accent', {
        color: pal.accent,
        roughness: 0.68,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matEmissive = makeMat('mat_pouch_emissive', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_pouch_patch_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = pal.patchInk;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.42);
        ctx.lineTo(w * 0.50, h * 0.18);
        ctx.lineTo(w * 0.82, h * 0.42);
        ctx.lineTo(w * 0.72, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.32);
        ctx.lineTo(w * 0.28, h * 0.50);
        ctx.closePath();
        ctx.fill();

        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('5.56 X3', w * 0.5, h * 0.68, w * 0.78);

        ctx.font = 'bold 24px monospace';
        ctx.fillText('MOD-03', w * 0.5, h * 0.85, w * 0.72);
    }, {
        width: 256,
        height: 256,
        roughness: 0.82,
        metalness: 0.02
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_od;
        if (matByName.mat_pouch_cordura) matByName.mat_pouch_cordura.color.set(p.cordura);
        if (matByName.mat_pouch_webbing) matByName.mat_pouch_webbing.color.set(p.webbing);
        if (matByName.mat_pouch_polymer) matByName.mat_pouch_polymer.color.set(p.polymer);
        if (matByName.mat_pouch_hardware) matByName.mat_pouch_hardware.color.set(p.hardware);
        if (matByName.mat_pouch_accent) matByName.mat_pouch_accent.color.set(p.accent);
        if (matByName.mat_pouch_emissive) {
            matByName.mat_pouch_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_pouch_emissive, p.emissive, 0.22);
            setNightEmissive(matByName.mat_pouch_emissive, p.emissive, 1.55);
        }
    });

    // 1. Static Back-Mount MOLLE Placard (z = 0 mounting face toward -Z)
    const backPlate = markNamedPart(makeMesh(
        'molle_back_placard',
        makeRoundedBox(L.placardW, L.placardH, L.placardD, 0.006 * S, 2, 2.35),
        matCordura
    ));
    backPlate.position.set(0, 0, L.backClearZ + L.placardD * 0.5);
    animGroup.add(backPlate);

    // Back-face PALS horizontal webbing rows & vertical tuck straps with brass snaps
    const palsRowYs = [-0.046 * S, 0.0, 0.046 * S];
    for (let i = 0; i < palsRowYs.length; i++) {
        const row = makeMesh(
            `molle_back_pals_${i + 1}`,
            makeRoundedBox(L.placardW * 0.90, 0.022 * S, 0.005 * S, 0.002 * S, 2, 2.2),
            matWebbing
        );
        row.position.set(0, palsRowYs[i], L.backClearZ + 0.002 * S);
        animGroup.add(row);
    }

    const molleStrapXs = [-0.105 * S, -0.035 * S, 0.035 * S, 0.105 * S];
    const snapGeo = makeLatheProfile(
        [[0, 0], [L.rSnap, 0], [L.rSnap, 0.004 * S], [L.rSnap * 0.72, 0.006 * S], [0, 0.006 * S]],
        10
    );
    snapGeo.rotateX(-Math.PI * 0.5);

    for (let i = 0; i < molleStrapXs.length; i++) {
        const sx = molleStrapXs[i];
        const vStrap = makeMesh(
            `molle_tuck_strap_${i + 1}`,
            makeRoundedBox(0.022 * S, L.placardH * 0.88, 0.006 * S, 0.002 * S, 2, 2.2),
            matWebbing
        );
        vStrap.position.set(sx, -0.004 * S, L.backClearZ + 0.001 * S);
        animGroup.add(vStrap);

        const snap = makeMesh(`molle_snap_btn_${i + 1}`, snapGeo, matHardware);
        snap.position.set(sx, -L.placardH * 0.36, L.backClearZ - 0.001 * S);
        animGroup.add(snap);
    }

    // Top SwiftClip attachment buckles on mounting placard
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const clipX = sgn * 0.098 * S;
        const clipBase = makeMesh(
            `swiftclip_buckle_${side}`,
            makeRoundedBox(0.028 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.3),
            matPolymer
        );
        clipBase.position.set(clipX, L.placardH * 0.5 + 0.008 * S, L.backClearZ + L.placardD * 0.5);
        animGroup.add(clipBase);

        const loopTab = makeMesh(
            `swiftclip_loop_${side}`,
            makeRoundedBox(0.018 * S, 0.016 * S, 0.008 * S, 0.002 * S, 2, 2.2),
            matWebbing
        );
        loopTab.position.set(clipX, L.placardH * 0.46, L.backClearZ + L.placardD + 0.002 * S);
        animGroup.add(loopTab);
    }

    // Optional Torso-Conformed Harness Straps when strapMode === 'worn'
    if (strapMode === 'worn') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const startPt = [sgn * 0.098 * S, L.placardH * 0.48, L.backClearZ + 0.006 * S];
            const endPt = [sgn * 0.124 * S, -L.placardH * 0.38, L.backClearZ + 0.006 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startPt, endPt, {
                mode: 'over_shoulder',
                strapWidth: 0.034 * S,
                strapThick: 0.007 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`harness_shoulder_strap_${side}`, strapGeo, matWebbing));
            animGroup.add(strapMesh);

            const adjBuckle = makeMesh(
                `harness_adj_buckle_${side}`,
                makeRoundedBox(0.038 * S, 0.024 * S, 0.012 * S, 0.003 * S, 2, 2.3),
                matPolymer
            );
            adjBuckle.position.set(sgn * 0.124 * S, -L.placardH * 0.38, L.backClearZ + 0.012 * S);
            animGroup.add(adjBuckle);
        }

        const crossStrapGeo = makeTorsoConformedStrap(
            clr,
            [-0.128 * S, -L.placardH * 0.32, L.backClearZ + 0.006 * S],
            [0.128 * S, -L.placardH * 0.32, L.backClearZ + 0.006 * S],
            {
                mode: 'cross_chest',
                strapWidth: 0.028 * S,
                strapThick: 0.006 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            }
        );
        animGroup.add(markNamedPart(makeMesh('harness_waist_strap', crossStrapGeo, matAccent)));
    }

    // 2. Dynamic Sway Pivot for the Triple Mag Pouch Carrier
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.backClearZ + L.swayPivotZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Local coordinates inside packSwayPivot (shift Y by -L.swayPivotY, Z by -(L.backClearZ + L.swayPivotZ))
    const toSwayY = (y) => y - L.swayPivotY;
    const toSwayZ = (z) => z - (L.backClearZ + L.swayPivotZ);

    // Front carrier chassis bridge connecting the 3 bays cleanly to the placard
    const carrierChassis = markNamedPart(makeMesh(
        'triple_carrier_chassis',
        makeRoundedBox(L.placardW * 0.96, L.bayH * 0.96, 0.018 * S, 0.006 * S, 2, 2.35),
        matCordura
    ));
    carrierChassis.position.set(0, toSwayY(L.bayCenterY), toSwayZ(L.backClearZ + L.placardD + 0.005 * S));
    packSwayPivot.add(carrierChassis);

    // Shared curved 5.56 tactical magazine profile (extruded along X, curved forward slightly)
    const buildMagGeometry = () => {
        const halfD = L.magD * 0.5;
        const h = L.magH;
        const curveZ = 0.014 * S;
        const pts = [
            [-halfD, 0],
            [halfD, 0],
            [halfD + curveZ * 0.35, h * 0.50],
            [halfD + curveZ, h],
            [-halfD + curveZ, h],
            [-halfD + curveZ * 0.35, h * 0.50]
        ];
        const geo = makeBeveledExtrude(pts, L.magW, 0.0035 * S, {
            axis: 'x',
            cornerRadius: 0.004 * S,
            bevelSegments: 2
        });
        return geo;
    };
    const magBaseGeo = buildMagGeometry();

    const grommetGeo = makeLatheProfile(
        [[0, 0], [L.rGrommet, 0], [L.rGrommet, 0.004 * S], [L.rGrommet * 0.55, 0.004 * S], [0, 0.002 * S]],
        10
    );

    const bayConfigs = [
        { tag: 'l', idx: 1, x: -L.bayPitchX, pivotName: 'flap_lid_l_pivot', openMul: 0.72 },
        { tag: 'c', idx: 2, x: 0, pivotName: 'flap_lid_pivot', openMul: 1.0 },
        { tag: 'r', idx: 3, x: L.bayPitchX, pivotName: 'flap_lid_r_pivot', openMul: 0.65 }
    ];

    let centerFrontWebHost = null;

    for (const cfg of bayConfigs) {
        const bx = cfg.x;
        const by = toSwayY(L.bayCenterY);
        const bz = toSwayZ(L.backClearZ + L.bayCenterZ);

        // Recessed-top Cordura pouch shell
        const pouchBody = markNamedPart(makeMesh(
            `mag_bay_shell_${cfg.tag}`,
            makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.008 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }),
            matCordura
        ));
        pouchBody.position.set(bx, by, bz);
        packSwayPivot.add(pouchBody);

        // Reinforced bottom corner piping & brass drainage grommet
        const botTrim = makeMesh(
            `mag_bay_base_trim_${cfg.tag}`,
            makeRoundedBox(L.bayW * 1.03, 0.016 * S, L.bayD * 1.03, 0.005 * S, 2, 2.3),
            matWebbing
        );
        botTrim.position.set(bx, by - L.bayH * 0.46, bz);
        packSwayPivot.add(botTrim);

        const grommet = makeMesh(`mag_bay_grommet_${cfg.tag}`, grommetGeo, matHardware);
        grommet.position.set(bx, by - L.bayH * 0.52, bz);
        packSwayPivot.add(grommet);

        // Front PALS webbing ladder rows on each bay (3 rows)
        for (let r = 0; r < 3; r++) {
            const ry = by - 0.042 * S + r * 0.036 * S;
            const webStrip = makeMesh(
                `bay_front_pals_${cfg.tag}_${r + 1}`,
                makeRoundedBox(L.bayW * 0.94, 0.018 * S, 0.007 * S, 0.002 * S, 2, 2.2),
                matWebbing
            );
            webStrip.position.set(bx, ry, bz + L.bayD * 0.5 + 0.003 * S);
            packSwayPivot.add(webStrip);
            if (cfg.tag === 'c' && r === 1) centerFrontWebHost = pouchBody;
        }

        // Elastic side retention band wrapping each bay horizontally
        const elasticBand = makeMesh(
            `bay_elastic_cinch_${cfg.tag}`,
            makeRoundedBox(L.bayW * 1.04, 0.022 * S, L.bayD * 1.02, 0.004 * S, 2, 2.3),
            matAccent
        );
        elasticBand.position.set(bx, by - 0.006 * S, bz);
        packSwayPivot.add(elasticBand);

        // Magazine inside the bay (center mag uses prismatic_slide pivot for reload preview)
        let magParent = packSwayPivot;
        let magLocalPos = [bx, by - L.bayH * 0.34, bz - 0.003 * S];
        if (cfg.tag === 'c') {
            const magSlidePivot = markNamedPart(mountPivotAtLocal('mag_slide_pivot', packSwayPivot, [bx, by - L.bayH * 0.34, bz - 0.003 * S], {
                role: 'mag_extract_slide',
                kind: 'prismatic_slide',
                axes: ['y'],
                limitsMeters: { y: [0, 0.14 * S] },
                defaultOpenRatio: openAmount
            }));
            const magSlideOff = makeOffsetGroup(magSlidePivot, 'mag_slide_offset', {
                rot: [0, 0, 0],
                pos: [0, openAmount * 0.088 * S, 0]
            });
            magParent = magSlideOff;
            magLocalPos = [0, 0, 0];
        }

        const magGroup = makeGroup(`magazine_unit_${cfg.tag}`);
        magGroup.position.set(magLocalPos[0], magLocalPos[1], magLocalPos[2]);
        if (cfg.tag !== 'c') {
            const microTilt = (rand() - 0.5) * 0.032;
            magGroup.rotation.z = microTilt;
        }
        magParent.add(magGroup);

        const magBody = markNamedPart(makeMesh(`rifle_mag_body_${cfg.tag}`, magBaseGeo, matPolymer));
        magGroup.add(magBody);

        // Polymer anti-slip waffle grip ribs near magazine top
        for (let rib = 0; rib < 3; rib++) {
            const ribMesh = makeMesh(
                `rifle_mag_rib_${cfg.tag}_${rib + 1}`,
                makeRoundedBox(L.magW * 1.04, 0.007 * S, L.magD * 1.06, 0.002 * S, 2, 2.2),
                matPolymer
            );
            ribMesh.position.set(0, L.magH * (0.64 + rib * 0.095), 0.008 * S + rib * 0.002 * S);
            magGroup.add(ribMesh);
        }

        // Floorplate & Ranger rubber quick-pull loop at top of magazine
        const floorPlate = makeMesh(
            `rifle_mag_floorplate_${cfg.tag}`,
            makeRoundedBox(L.magW * 1.08, 0.012 * S, L.magD * 1.12, 0.003 * S, 2, 2.3),
            matAccent
        );
        floorPlate.position.set(0, L.magH + 0.002 * S, 0.014 * S);
        magGroup.add(floorPlate);

        const pullLoopGeo = makeTaperedTube(
            [
                [-0.018 * S, L.magH + 0.004 * S, 0.014 * S],
                [-0.016 * S, L.magH + 0.024 * S, 0.016 * S],
                [0, L.magH + 0.030 * S, 0.017 * S],
                [0.016 * S, L.magH + 0.024 * S, 0.016 * S],
                [0.018 * S, L.magH + 0.004 * S, 0.014 * S]
            ],
            [0.0042 * S, 0.0045 * S, 0.005 * S, 0.0045 * S, 0.0042 * S],
            12,
            6,
            { profile: 'strap', aspect: 1.8 }
        );
        magGroup.add(makeMesh(`rifle_mag_pull_loop_${cfg.tag}`, pullLoopGeo, matPolymer));

        // Localized ammo-counter LED pip on center magazine
        if (cfg.tag === 'c') {
            const ledPip = makeMesh(
                'mag_counter_led_pip',
                makeRoundedBox(0.012 * S, 0.006 * S, 0.005 * S, 0.0015 * S, 2, 2.2),
                matEmissive,
                false
            );
            ledPip.position.set(0, L.magH * 0.86, L.magD * 0.5 + 0.012 * S);
            magGroup.add(ledPip);
        }

        // Articulated Hinged Lid / Bungee Retention Pivot at Upper-Rear Rim
        const hingeY = toSwayY(L.bayTopY + 0.022 * S);
        const hingeZ = toSwayZ(L.backClearZ + L.placardD + 0.006 * S);
        const flapPivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, packSwayPivot, [bx, hingeY, hingeZ], {
            role: 'pouch_flap_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-110, 0] },
            defaultOpenRatio: openAmount
        }));

        const openDeg = openAmount * 98 * cfg.openMul;
        const flapOff = makeOffsetGroup(flapPivot, `${cfg.pivotName}_offset`, {
            rot: [-THREE.MathUtils.degToRad(openDeg), 0, 0],
            pos: [0, 0, 0]
        });

        if (pouchStyle === 'flap_cover') {
            // Sculpted curved Cordura storm flap arching over the magazine top and down the front
            const flapPts = [
                [0, -0.006 * S],
                [0.056 * S, 0.018 * S],
                [0.064 * S, -0.006 * S],
                [0.062 * S, -L.flapH],
                [0.051 * S, -L.flapH],
                [0.052 * S, -0.004 * S],
                [0.044 * S, 0.008 * S],
                [0, -0.016 * S]
            ];
            const flapGeo = makeBeveledExtrude(flapPts, L.bayW * 0.92, 0.003 * S, {
                axis: 'x',
                cornerRadius: 0.004 * S,
                bevelSegments: 2
            });
            const flapMesh = markNamedPart(makeMesh(`pouch_storm_flap_${cfg.tag}`, flapGeo, matCordura));
            flapOff.add(flapMesh);

            // Chunky front polymer buckle & pull tab at flap tip
            const buckle = makeMesh(
                `pouch_flap_buckle_${cfg.tag}`,
                makeRoundedBox(0.028 * S, 0.024 * S, 0.010 * S, 0.003 * S, 2, 2.3),
                matPolymer
            );
            buckle.position.set(0, -L.flapH + 0.014 * S, 0.065 * S);
            flapOff.add(buckle);

            const pullTab = makeMesh(
                `pouch_flap_tab_${cfg.tag}`,
                makeRoundedBox(0.020 * S, 0.018 * S, 0.006 * S, 0.002 * S, 2, 2.2),
                matAccent
            );
            pullTab.position.set(0, -L.flapH - 0.008 * S, 0.060 * S);
            flapOff.add(pullTab);
        } else {
            // Open-top speed-reload shock-cord bungee arch + Hypalon grip tab
            const bungeeGeo = makeTaperedTube(
                [
                    [-0.018 * S, -0.008 * S, 0.002 * S],
                    [-0.014 * S, 0.036 * S, 0.032 * S],
                    [0, 0.044 * S, 0.044 * S],
                    [0.014 * S, 0.036 * S, 0.032 * S],
                    [0.018 * S, -0.008 * S, 0.002 * S]
                ],
                L.rCord,
                14,
                6
            );
            flapOff.add(markNamedPart(makeMesh(`pouch_bungee_cord_${cfg.tag}`, bungeeGeo, matAccent)));

            const hypalonTab = makeMesh(
                `pouch_bungee_tab_${cfg.tag}`,
                makeRoundedBox(0.030 * S, 0.014 * S, 0.018 * S, 0.003 * S, 2, 2.3),
                matPolymer
            );
            hypalonTab.position.set(0, 0.044 * S, 0.045 * S);
            flapOff.add(hypalonTab);

            const cordLock = makeMesh(
                `pouch_cord_lock_${cfg.tag}`,
                makeRoundedBox(0.014 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.3),
                matHardware
            );
            cordLock.position.set(0, -0.004 * S, 0.006 * S);
            flapOff.add(cordLock);
        }

        // Magazine draw sockets on each bay
        addSocket(`slot_${cfg.idx}`, packSwayPivot, [bx, toSwayY(L.bayTopY + 0.025 * S), bz], [0, 0, 0], {
            accepts: ['projectile', 'pickup']
        });
    }

    // Center Velcro morale patch panel + 256px canvas decal
    const velcroPanel = markNamedPart(makeMesh(
        'center_velcro_patch_pad',
        makeRoundedBox(0.068 * S, 0.056 * S, 0.006 * S, 0.002 * S, 2, 2.2),
        matWebbing
    ));
    velcroPanel.position.set(0, toSwayY(L.bayCenterY + 0.016 * S), toSwayZ(L.backClearZ + L.bayCenterZ + L.bayD * 0.5 + 0.008 * S));
    packSwayPivot.add(velcroPanel);

    mountSurfaceDecal('unit_morale_patch_decal', velcroPanel, matPatchDecal, [0.060 * S, 0.048 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    // 3. Asymmetric Tactical Side Gear (Hero Asymmetry & Night Accent)
    if (hasSideGear) {
        const leftX = -L.placardW * 0.5 - 0.010 * S;
        const rightX = L.placardW * 0.5 + 0.014 * S;
        const sideY = toSwayY(L.bayCenterY);
        const sideZ = toSwayZ(L.backClearZ + L.bayCenterZ - 0.004 * S);

        // Left side: dual elastic loops + glowing tactical chem-light + top D-carabiner
        for (const ly of [-0.032 * S, 0.024 * S]) {
            const loop = makeMesh(
                `side_chem_loop_${ly > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(0.022 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.3),
                matWebbing
            );
            loop.position.set(leftX + 0.004 * S, sideY + ly, sideZ);
            packSwayPivot.add(loop);
        }

        const chemGeo = makeLatheProfile(
            [
                [0, -L.chemLen * 0.5],
                [L.rChem * 0.9, -L.chemLen * 0.5],
                [L.rChem, -L.chemLen * 0.44],
                [L.rChem, L.chemLen * 0.42],
                [L.rChem * 0.78, L.chemLen * 0.5],
                [0, L.chemLen * 0.5]
            ],
            12
        );
        const chemStick = markNamedPart(makeMesh('tactical_chemlight_stick', chemGeo, matEmissive, false));
        chemStick.position.set(leftX - 0.002 * S, sideY + 0.004 * S, sideZ);
        chemStick.rotation.z = 0.04;
        packSwayPivot.add(chemStick);

        const chemCap = makeMesh(
            'tactical_chemlight_cap',
            makeRoundedBox(0.018 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.3),
            matPolymer
        );
        chemCap.position.set(leftX - 0.004 * S, sideY + L.chemLen * 0.5 + 0.004 * S, sideZ);
        packSwayPivot.add(chemCap);

        const carabinerGeo = makeTaperedTube(
            [
                [0, 0.016 * S, 0],
                [-0.014 * S, 0.012 * S, 0.006 * S],
                [-0.016 * S, -0.012 * S, 0.008 * S],
                [0, -0.018 * S, 0.002 * S],
                [0.006 * S, 0, -0.004 * S],
                [0, 0.016 * S, 0]
            ],
            0.0034 * S,
            14,
            6,
            { closed: true }
        );
        const carabiner = makeMesh('side_tactical_carabiner', carabinerGeo, matHardware);
        carabiner.position.set(leftX + 0.002 * S, sideY + 0.062 * S, sideZ + 0.004 * S);
        packSwayPivot.add(carabiner);

        // Right side: compact tourniquet / pistol-mag micro-pouch + IR strobe beacon
        const tqPouch = markNamedPart(makeMesh(
            'side_tq_micro_pouch',
            makeRoundedBox(0.032 * S, 0.104 * S, 0.034 * S, 0.006 * S, 2, 2.35),
            matCordura
        ));
        tqPouch.position.set(rightX, sideY - 0.010 * S, sideZ);
        packSwayPivot.add(tqPouch);

        const tqStrap = makeMesh(
            'side_tq_red_tab',
            makeRoundedBox(0.035 * S, 0.016 * S, 0.037 * S, 0.004 * S, 2, 2.2),
            matAccent
        );
        tqStrap.position.set(rightX, sideY + 0.022 * S, sideZ);
        packSwayPivot.add(tqStrap);

        const irStrobeBody = makeMesh(
            'side_ir_strobe_housing',
            makeRoundedBox(0.026 * S, 0.030 * S, 0.022 * S, 0.005 * S, 2, 2.3),
            matPolymer
        );
        irStrobeBody.position.set(rightX - 0.002 * S, sideY + 0.058 * S, sideZ + 0.004 * S);
        packSwayPivot.add(irStrobeBody);

        const irStrobeDome = makeMesh(
            'side_ir_strobe_dome',
            makeRoundedBox(0.014 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4),
            matEmissive,
            false
        );
        irStrobeDome.position.set(rightX - 0.002 * S, sideY + 0.072 * S, sideZ + 0.006 * S);
        packSwayPivot.add(irStrobeDome);
    }

    // 4. Mandatory Attachment Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });

    addAutoCollider([backPlate, carrierChassis], {
        name: 'col_placard_main',
        type: 'box',
        parentNode: packSwayPivot,
        pad: 0.012 * S,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mag_bays',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, toSwayY(L.bayCenterY + 0.012 * S), toSwayZ(L.backClearZ + L.bayCenterZ)],
        halfExtents: [L.placardW * 0.52, L.bayH * 0.58, L.bayD * 0.65],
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